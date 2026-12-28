import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  output:
    process.env.NEXT_OUTPUT_STANDALONE === "true" || process.platform !== "win32"
      ? "standalone"
      : undefined,
  reactStrictMode: true,
  poweredByHeader: false,
  sassOptions: {
    includePaths: ["./src/styles"],
  },
};

export default nextConfig;
