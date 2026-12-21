import type { NextConfig } from "next";

const apiUrl = new URL(process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:5000");

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    qualities: [75, 85], // 85 is used by the landing page hero
    remotePatterns: [
      // posters that come from TMDB
      { protocol: "https", hostname: "image.tmdb.org", pathname: "/t/p/**" },
      // posters uploaded through the admin page (served by the backend)
      {
        protocol: apiUrl.protocol.replace(":", "") as "http" | "https",
        hostname: apiUrl.hostname,
        port: apiUrl.port,
        pathname: "/uploads/**",
      },
    ],
  },
};

export default nextConfig;
