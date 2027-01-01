import { Suspense } from "react";
import { AdminBar } from "@/components/layout/admin-bar";
import { Toaster } from "@/components/ui/toast";
import { PublicShell } from "@/components/layout/public-shell";
import { getSiteSettings } from "@/lib/site/site-settings";
import { JsonLd } from "@/components/shared/json-ld";
import { organizationJsonLd, websiteJsonLd } from "@/lib/blog/structured-data";
import { getMenuTree } from "@/lib/site/menu";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const [settings, headerMenu, mobileMenu, footerQuickMenu, footerBlogMenu] = await Promise.all([
    getSiteSettings(),
    getMenuTree("HEADER_DESKTOP"),
    getMenuTree("HEADER_MOBILE"),
    getMenuTree("FOOTER_QUICK"),
    getMenuTree("FOOTER_BLOG"),
  ]);

  return (
    <>
      <JsonLd data={organizationJsonLd(settings)} />
      <JsonLd data={websiteJsonLd(settings)} />
      <Suspense fallback={null}>
        <AdminBar />
      </Suspense>
      <PublicShell appDownloadUrl={settings.appDownloadUrl ?? ""} siteName={settings.siteName} siteDescription={settings.siteDescription} logoUrl={settings.logo.url} logoAlt={settings.logo.alt} socials={settings.socials} headerMenu={headerMenu} mobileMenu={mobileMenu} footerQuickMenu={footerQuickMenu} footerBlogMenu={footerBlogMenu}>
        {children}
      </PublicShell>
      <Toaster />
    </>
  );
}
