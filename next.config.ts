import type { NextConfig } from "next";

import { DEFAULT_R2_PUBLIC_URL, r2PublicBase } from "./lib/media/r2-url";

function mediaRemotePatterns() {
  const bases = [...new Set([DEFAULT_R2_PUBLIC_URL, r2PublicBase()])];
  const patterns = bases.map((value) => {
    const url = new URL(value);
    const basePath = url.pathname.replace(/\/+$/, "");
    return {
      protocol: "https" as const,
      hostname: url.hostname,
      pathname: basePath ? `${basePath}/**` : "/**",
    };
  });
  patterns.push({
    protocol: "https" as const,
    hostname: "**.r2.dev",
    pathname: "/uploads/**",
  });
  return patterns;
}

const nextConfig: NextConfig = {
  serverExternalPackages: ["svg-captcha"],
  experimental: {
    optimizePackageImports: ["lucide-react", "radix-ui"],
  },
  images: {
    unoptimized: true,
    remotePatterns: mediaRemotePatterns(),
  },
};

export default nextConfig;
