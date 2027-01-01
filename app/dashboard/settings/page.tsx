import Link from "next/link";

import { SettingsForm } from "@/components/dashboard/settings/settings-form";
import { DashboardEmptyState } from "@/components/dashboard/shared/dashboard-empty-state";
import { DashboardPageHeader } from "@/components/dashboard/shared/dashboard-page-header";
import { Button } from "@/components/ui/button";
import { SETTINGS_LABELS } from "@/data/dashboard/settings";
import { resolveCoverImage } from "@/lib/media/cover-image";
import { prisma } from "@/lib/prisma";
import { FALLBACK_SITE_SETTINGS } from "@/lib/site/site";

export const dynamic = "force-dynamic";

export const metadata = {
  title: SETTINGS_LABELS.title,
};

export default async function DashboardSettingsPage() {
  let row: Awaited<ReturnType<typeof prisma.siteSettings.findUnique>> = null;
  let dbError = false;
  try {
    row = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  } catch (error) {
    console.error("Failed to load site settings", error);
    dbError = true;
  }

  return (
    <div className="space-y-5">
      <DashboardPageHeader title={SETTINGS_LABELS.title} description={SETTINGS_LABELS.description} />

      {dbError ? (
        <DashboardEmptyState
          variant="error"
          title="تنظیمات از دیتابیس خوانده نشد"
          hint="برای جلوگیری از پاک شدن تنظیمات واقعی، فرم در این وضعیت نمایش داده نمی شود. اتصال دیتابیس را بررسی کنید و دوباره تلاش کنید."
          action={
            <Button asChild variant="outline" className="h-10 rounded-lg px-4 text-[13px] font-bold">
              <Link href="/dashboard/settings">تلاش دوباره</Link>
            </Button>
          }
        />
      ) : (
        <SettingsForm
          initial={{
            siteName: row?.siteName ?? FALLBACK_SITE_SETTINGS.siteName,
            siteTitle: row?.siteTitle ?? FALLBACK_SITE_SETTINGS.siteTitle,
            siteDescription: row?.siteDescription ?? FALLBACK_SITE_SETTINGS.siteDescription,
            defaultSeoTitle: row?.defaultSeoTitle ?? "",
            defaultSeoDescription: row?.defaultSeoDescription ?? "",
            logoImage: row?.logoImage ?? "",
            logoImageAlt: row?.logoImageAlt ?? "",
            faviconImage: row?.faviconImage ?? "",
            defaultOgImage: row?.defaultOgImage ?? "",
            defaultOgImageAlt: row?.defaultOgImageAlt ?? "",
            telegramUrl: row?.telegramUrl ?? "",
            instagramUrl: row?.instagramUrl ?? "",
            youtubeUrl: row?.youtubeUrl ?? "",
            twitterUrl: row?.twitterUrl ?? "",
            appDownloadUrl: row?.appDownloadUrl ?? "",
          }}
          initialLogoUrl={resolveCoverImage(row?.logoImage)}
          initialFaviconUrl={resolveCoverImage(row?.faviconImage)}
          initialOgImageUrl={resolveCoverImage(row?.defaultOgImage)}
        />
      )}
    </div>
  );
}
