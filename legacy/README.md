# Legacy server setup (not used by the deployed site)

Until December 2026 the site ran as three Docker containers: the Next.js server, an Express contact API that sent
mail over SMTP (`services/contact-api/`), and an Nginx gateway (`gateway/`). The site is now a fully static export
(`next.config.ts` sets `output: "export"`), so none of this is needed to build or host it.

The files are kept here for reference only. They are not built, linted or deployed. Delete the folder once the new
contact route (a Cloudflare Pages Function or a form service) is in place and nobody needs the old API.
