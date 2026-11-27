import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "atlenterpriseltd.com" },
      { protocol: "https", hostname: "themexriver.com" },
    ],
  },
};

export default nextConfig;
