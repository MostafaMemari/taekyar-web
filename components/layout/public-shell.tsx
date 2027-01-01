"use client";

import { usePathname } from "next/navigation";
import { SpaceShell } from "@/components/reference/space-shell";

export function PublicShell({
  appDownloadUrl,
  siteName,
  logoUrl,
  logoAlt,
  children,
}: {
  appDownloadUrl: string;
  siteName?: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const ownShell = pathname === "/" || /^\/techniques\/[^/]+\/[^/]+$/.test(pathname);
  if (ownShell) return <>{children}</>;
  return (
    <SpaceShell appDownloadUrl={appDownloadUrl} siteName={siteName} logoUrl={logoUrl} logoAlt={logoAlt}>
      <main>{children}</main>
    </SpaceShell>
  );
}
