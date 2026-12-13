import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain static site to out/,
// which can be uploaded to any static host (GitHub Pages, Netlify, Cloudflare Pages).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
};

export default nextConfig;
