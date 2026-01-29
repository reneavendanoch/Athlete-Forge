import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@athlete-forge/shared"],
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  }
};

export default nextConfig;
