import type { NextConfig } from "next";

import { DEFAULT_R2_PUBLIC_URL, r2PublicBase } from "./lib/media/r2-url";

const nextConfig: NextConfig = {
  serverExternalPackages: ["svg-captcha"],
  experimental: {
    optimizePackageImports: ["lucide-react", "radix-ui"],
  },
  images: {
    remotePatterns: [
      ...new Set(
        [DEFAULT_R2_PUBLIC_URL, r2PublicBase()].map(
          (value) => new URL(value).hostname,
        ),
      ),
    ].map((hostname) => ({ protocol: "https" as const, hostname })),
  },
};

export default nextConfig;
