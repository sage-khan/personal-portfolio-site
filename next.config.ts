import type { NextConfig } from "next";

// Fully static export: `npm run build` writes plain HTML, CSS and JS to `out/`, which any static host can serve.
//
// BASE_PATH is set only when the site lives under a sub-path, as on GitHub Pages
// (https://sage-khan.github.io/personal-portfolio-site/ needs BASE_PATH=/personal-portfolio-site).
// Leave it unset for Cloudflare Pages or a custom domain, where the site sits at the root. See DEPLOY.md.
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
  // Plain <img> tags and metadata images do not get the base path on their own; src/lib/asset.ts reads this.
  // SITE_URL is inlined too, so server and browser code agree on the public address.
  env: { NEXT_PUBLIC_BASE_PATH: basePath, SITE_URL: process.env.SITE_URL || "" },
};

export default nextConfig;
