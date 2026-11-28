import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  /* config options here */
  output: "export",
  basePath: isProd ? "/Matematika-Bangun-Datar-Lingkaran" : "",
  images: {
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
  },
  // Disabled for static export (`output: "export"`): PPR cannot be enabled in export mode.
  // cacheComponents: true,
  // partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
