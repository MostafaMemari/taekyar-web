"use client";

import { usePathname } from "next/navigation";
import { SpaceShell } from "@/components/reference/space-shell";
import type { SiteSocialLink } from "@/lib/site/site-settings";
import type { MenuItemNode } from "@/lib/site/menu";

export function PublicShell({
  appDownloadUrl,
  siteName,
  siteDescription,
  logoUrl,
  logoAlt,
  socials = [],
  headerMenu,
  mobileMenu,
  footerQuickMenu,
  footerBlogMenu,
  children,
}: {
  appDownloadUrl: string;
  siteName?: string;
  siteDescription?: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  socials?: SiteSocialLink[];
  headerMenu?: MenuItemNode[];
  mobileMenu?: MenuItemNode[];
  footerQuickMenu?: MenuItemNode[];
  footerBlogMenu?: MenuItemNode[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const ownShell = pathname === "/" || /^\/techniques\/[^/]+\/[^/]+$/.test(pathname);
  if (ownShell) return <>{children}</>;
  return (
    <SpaceShell appDownloadUrl={appDownloadUrl} siteName={siteName} siteDescription={siteDescription} logoUrl={logoUrl} logoAlt={logoAlt} socials={socials} headerMenu={headerMenu} mobileMenu={mobileMenu} footerQuickMenu={footerQuickMenu} footerBlogMenu={footerBlogMenu}>
      <main>{children}</main>
    </SpaceShell>
  );
}
