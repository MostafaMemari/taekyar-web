import { Suspense } from "react";
import { AdminBar } from "@/components/layout/admin-bar";
import { ScrollReset } from "@/components/layout/scroll-reset";
import { Toaster } from "@/components/ui/toast";
import { PublicShell } from "@/components/layout/public-shell";
import { getSiteSettings } from "@/lib/site/site-settings";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <>
      <Suspense fallback={null}>
        <ScrollReset />
      </Suspense>
      <Suspense fallback={null}>
        <AdminBar />
      </Suspense>
      <PublicShell appDownloadUrl={settings.appDownloadUrl ?? ""} siteName={settings.siteName} logoUrl={settings.logo.url} logoAlt={settings.logo.alt} socials={settings.socials}>
        {children}
      </PublicShell>
      <Toaster />
    </>
  );
}
