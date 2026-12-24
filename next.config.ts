import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Used only when the build could not copy these pictures (scripts/aziz-rasm.mjs).
  rewrites: async () => ({ beforeFiles: [], afterFiles: [], fallback: [{ source: "/aziz/:file", destination: "https://aziz-parfums-zeta.vercel.app/p/:file" }] }),
  cacheComponents: true,
  partialPrefetching: true,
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
