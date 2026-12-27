# Deploying the site

The site is a fully static Next.js export. `npm run build` writes plain HTML, CSS, JS and images to `out/`. There
is no server code, no API route and no database, so any static host can serve it. Cloudflare Pages is the
intended host: the free plan has no bandwidth cap and allows commercial use, and it reads the `_redirects` and
`_headers` files in `public/`.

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
   | Environment variable | `NODE_VERSION` = `22` |

4. Save and deploy. The first build gives an address like `personal-portfolio-site.pages.dev`. Check it before
   adding a domain.

Every push to `main` then deploys again on its own, and every other branch gets a preview address.

## Custom domain

1. Decide the domain. `src/data/site.ts` holds `url: "https://sagekhan.com"` as a placeholder; change it to the
   real domain first, since the sitemap, canonical links and Open Graph cards use it.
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

- `src/data/site.ts`: set the domain, the Patreon URL and `live: true` once the page is published, and
  `showPrices` once prices are approved.
- `/aviso-legal/`: fill the `[POR COMPLETAR]` fields (address and tax ID) with your gestor. Spain's LSSI requires
  them on a site that sells services.
- Check the Calendly link (`site.calendly`) opens the right event.

## Any other static host

Netlify, GitHub Pages, Vercel or a plain web server work too: run `npm run build` and serve `out/`. Only
Cloudflare Pages and Netlify read `public/_redirects` and `public/_headers`; elsewhere set the same redirects in
that host's own config.
