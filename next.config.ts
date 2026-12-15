import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  images: {
    // 75 for regular images, 90 for About hover previews (screenshot text).
    qualities: [75, 90],
  },
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Only the icons actually imported are bundled from these barrel packages.
    optimizePackageImports: ["lucide-react", "react-icons"],
  },
  // Projects/experience are home-page sections now; keep old URLs working.
  async redirects() {
    return [
      { source: "/projects", destination: "/#projects", permanent: false },
      { source: "/experience", destination: "/#experience", permanent: false },
    ];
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
