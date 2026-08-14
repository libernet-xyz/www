import type { NextConfig } from "next";

/**
 * Set NEXT_PUBLIC_BASE_PATH when the site is served from a subpath, e.g. a
 * GitHub Pages project site. Leave it unset for a custom domain at the root.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  images: { unoptimized: true },
};

export default nextConfig;
