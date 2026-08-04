import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/demo/atl-enterprise-website',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
