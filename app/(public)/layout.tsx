import { Suspense } from "react";
import { AdminBar } from "@/components/layout/admin-bar";
import { Footer } from "@/components/layout/footer/footer";
import { Header } from "@/components/layout/header/header";
import { ScrollReset } from "@/components/layout/scroll-reset";
import { ReadingProgress } from "@/components/shared/reading-progress";
import { Toaster } from "@/components/ui/toast";
import { getMenuTree } from "@/lib/site/menu";
import { MOBILE_NAV_FALLBACK, navLinks } from "@/data/layout/navigation";
import { getSiteSettings } from "@/lib/site/site-settings";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const [settings, desktopItems, mobileItems] = await Promise.all([
    getSiteSettings(),
    getMenuTree("HEADER_DESKTOP"),
    getMenuTree("HEADER_MOBILE"),
  ]);

  const mobileNav = mobileItems.length > 0 ? mobileItems : MOBILE_NAV_FALLBACK;
  const desktopNav =
    desktopItems.length > 0
      ? desktopItems
      : navLinks.map(({ href, label }, index) => ({ id: -(index + 1), title: label, href, children: [] }));

  return (
    <>
      <Suspense fallback={null}>
        <ScrollReset />
      </Suspense>
      <ReadingProgress />
      <Suspense fallback={null}>
        <AdminBar />
      </Suspense>
      <div className="flex min-h-full flex-1 flex-col">
        <Header
          siteName={settings.siteName}
          logoImage={settings.logo.url}
          logoImageAlt={settings.logo.alt}
          appDownloadUrl={settings.appDownloadUrl}
          navItems={desktopNav}
          mobileNavItems={mobileNav}
        />
        <main className="theme-light flex-1 text-foreground">{children}</main>
      </div>
      <Footer />
      <Toaster />
    </>
  );
}
