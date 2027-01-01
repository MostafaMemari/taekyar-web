import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["svg-captcha"],
  experimental: {
    optimizePackageImports: ["lucide-react", "radix-ui"],
  },
  images: {
    remotePatterns: [
      ...new Set(
        [
          "https://pub-9647e65a458f459dabe85731843886b4.r2.dev",
          process.env.NEXT_PUBLIC_R2_PUBLIC_URL,
          process.env.R2_PUBLIC_URL,
        ]
          .filter((value): value is string => Boolean(value?.trim()))
          .map((value) => new URL(value).hostname),
      ),
    ].map((hostname) => ({ protocol: "https" as const, hostname })),
  },
};

export default nextConfig;
