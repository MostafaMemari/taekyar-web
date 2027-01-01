"use client";

import { usePathname } from "next/navigation";
import { SpaceShell } from "@/components/reference/space-shell";
import type { SiteSocialLink } from "@/lib/site/site-settings";

export function PublicShell({
  appDownloadUrl,
  siteName,
  logoUrl,
  logoAlt,
  socials = [],
  children,
}: {
  appDownloadUrl: string;
  siteName?: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  socials?: SiteSocialLink[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const ownShell = pathname === "/" || /^\/techniques\/[^/]+\/[^/]+$/.test(pathname);
  if (ownShell) return <>{children}</>;
  return (
    <SpaceShell appDownloadUrl={appDownloadUrl} siteName={siteName} logoUrl={logoUrl} logoAlt={logoAlt} socials={socials}>
      <main>{children}</main>
    </SpaceShell>
  );
}
