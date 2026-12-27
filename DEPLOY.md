# Deploying the site

The site is a fully static Next.js export. `npm run build` writes plain HTML, CSS, JS and images to `out/`. There
is no server code, no API route and no database, so any static host can serve it.

Two environment variables decide where the build expects to live:

| Variable | GitHub Pages | Cloudflare Pages or a custom domain |
|---|---|---|
| `BASE_PATH` | `/personal-portfolio-site` | leave unset (site at the root) |
| `SITE_URL` | `https://sage-khan.github.io/personal-portfolio-site` | the full address, for example `https://example.com` (no trailing slash) |

`BASE_PATH` sets Next's `basePath` and `assetPrefix` and is passed to `src/lib/asset.ts`, which prefixes the plain
`<img>` tags. `SITE_URL` feeds `site.url` in `src/data/site.ts`, which the sitemap, `robots.txt`, canonical links and
Open Graph cards use. Without `SITE_URL` the GitHub Pages address is used.

## GitHub Pages (live now)

The site is published at https://sage-khan.github.io/personal-portfolio-site/ from this repository, with no extra
account.

1. Once only: on GitHub, Settings, Pages, Build and deployment, Source: GitHub Actions.
2. Every push to `main` runs `.github/workflows/pages.yml`. It builds with the two variables above, uploads `out/`
   with `actions/upload-pages-artifact` and publishes it with `actions/deploy-pages`. It can also be started by hand
   from the Actions tab (Run workflow).
3. Check a build locally the same way:

   ```bash
   BASE_PATH=/personal-portfolio-site npm run build
   mkdir -p /tmp/pages && ln -sfn "$PWD/out" /tmp/pages/personal-portfolio-site
   python3 -m http.server 8080 -d /tmp/pages   # open http://localhost:8080/personal-portfolio-site/
   ```

GitHub Pages does not read `public/_redirects` or `public/_headers`; those two files are for Cloudflare Pages. GitHub's
terms say Pages is not meant for a site run mainly as an online business or for commercial transactions. The site
takes no payments and works as a portfolio and price list, but move to Cloudflare Pages once there is paid work
through it.

## Cloudflare Pages (live since 28 Dec 2026)

Project `sagekhan` on Dan's Cloudflare account, live at https://sagekhan.pages.dev/. It was made by Direct Upload: the
site was built with `SITE_URL=https://sagekhan.pages.dev` and no `BASE_PATH`, and `out/` was uploaded as a zip in the
dashboard. A Direct Upload project does not rebuild on a push. To update it, either upload a new build the same way
(Workers & Pages, sagekhan, Create deployment), or run `npx wrangler pages deploy out --project-name sagekhan` after a
`wrangler login`. A Git-connected project, made with the steps below, rebuilds on every push but needs a new name
(Direct Upload projects cannot be switched to Git).

## Cloudflare Pages, first time

1. Sign in at https://dash.cloudflare.com, then go to Workers & Pages, Create, Pages, Connect to Git.
2. Pick the GitHub repository `sage-khan/personal-portfolio-site` and the branch `main`.
3. Build settings:

   | Setting | Value |
   |---|---|
   | Framework preset | None (or "Next.js (Static HTML Export)") |
   | Build command | `npm run build` |
   | Build output directory | `out` |
   | Root directory | (leave empty) |
   | Environment variables | `NODE_VERSION` = `22`, `SITE_URL` = the Pages or custom-domain address. Do not set `BASE_PATH` |

4. Save and deploy. The first build gives an address like `personal-portfolio-site.pages.dev`. Check it before
   adding a domain.

Every push to `main` then deploys again on its own, and every other branch gets a preview address.

## Custom domain

1. Decide the domain, then set `SITE_URL` to it in the Pages project (Settings, Variables), since the sitemap,
   canonical links and Open Graph cards use it. No domain is registered yet.
2. In the Pages project, Custom domains, Set up a domain. If the domain's DNS is on Cloudflare the record is made
   for you; otherwise add the CNAME it shows at your registrar.
3. Add the `www` variant too and let one redirect to the other (Cloudflare Rules, Redirect Rules).

## Keeping the essay lists fresh

The Writing page and the home page read the Substack and Medium RSS feeds at build time. A new essay appears after
the next build. Two ways to rebuild without a code change:

- Pages project, Settings, Builds, Deploy hooks: create a hook and call it from any scheduler, or
- a GitHub Action on a nightly `schedule` that runs `curl -X POST <deploy hook URL>`. Keep the hook URL in a
  GitHub secret, never in the repository.

If a feed cannot be reached during a build, the hand-kept list in `src/data/blogs.ts` is used instead, so a build
never fails because of a feed.

## Analytics (optional)

Cloudflare Web Analytics (Pages project, Metrics, Web Analytics) counts visits without cookies. If you turn it
on, update the Hosting paragraph on `/privacy/` to say so.

## Before the first public launch

- `src/data/site.ts`: set the Patreon URL and `live: true` once the page is published. `showPrices` is `true` since
  2026-12-27 (approved "from" prices in `src/data/packages.ts` and `src/data/training.ts`); set it to `false` to hide
  every price at once.
- `/aviso-legal/`: fill the `[POR COMPLETAR]` fields (address and tax ID) with your gestor. Spain's LSSI requires
  them on a site that sells services.
- Check the Calendly link (`site.calendly`) opens the right event.

## Any other static host

Netlify, Vercel or a plain web server work too: run `npm run build` (with `BASE_PATH` only if the site sits under a
sub-path) and serve `out/`. Only
Cloudflare Pages and Netlify read `public/_redirects` and `public/_headers`; elsewhere set the same redirects in
that host's own config.
