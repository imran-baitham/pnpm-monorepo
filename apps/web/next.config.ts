import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  transpilePackages: ["@pnpm-monorepo/utils"],
};

export default nextConfig;
