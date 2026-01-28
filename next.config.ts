import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/cf-electric",
  assetPrefix: "/cf-electric/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
