import type { NextConfig } from "next";

// GitHub Pages build: PAGES=1 gives a static export under /reva-gratias.
const pages = process.env.PAGES === "1";

const nextConfig: NextConfig = {
  ...(pages ? { output: "export" as const, basePath: "/reva-gratias", trailingSlash: true, images: { unoptimized: true } } : {}),
  poweredByHeader: false,
  allowedDevOrigins: ["127.0.0.1"],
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
