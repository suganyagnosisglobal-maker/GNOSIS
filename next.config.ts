import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Allows opening the dev server via 127.0.0.1 / LAN; otherwise Next blocks dev JS chunks and hydration fails.
  allowedDevOrigins: ["127.0.0.1", "172.28.224.1"],
  images: {
    unoptimized: true,
  },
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
