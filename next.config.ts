import type { NextConfig } from "next";

// Fully static export: `npm run build` writes plain HTML, CSS and JS to `out/`,
// which any static host can serve (Cloudflare Pages is the target, see DEPLOY.md).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
