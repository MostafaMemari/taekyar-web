import { DashboardEmptyState } from "@/components/dashboard/shared/dashboard-empty-state";
import { DashboardPageHeader } from "@/components/dashboard/shared/dashboard-page-header";
import { TechniqueFamilyForm } from "@/components/dashboard/techniques/technique-family-form";
import { prisma } from "@/lib/prisma";
import { getTechniqueFamilyOptions } from "@/lib/techniques/families";

export const dynamic = "force-dynamic";
export const metadata = { title: "خانواده های فن", robots: { index: false, follow: false } };

export default async function TechniqueFamiliesPage() {
  let families: Awaited<ReturnType<typeof prisma.techniqueFamily.findMany>> = [];
  let dbError = false;
  try {
    await getTechniqueFamilyOptions();
    families = await prisma.techniqueFamily.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      include: { seo: true },
    });
  } catch (error) {
    console.error("Failed to load technique families", error);
    dbError = true;
  }

  return (
    <div className="space-y-5">
      <DashboardPageHeader title="خانواده های فن" description="نام، گروه، توضیح، ترتیب و سئوی خانواده های فن را ویرایش کنید؛ تغییرها در سایت و سایت مپ اعمال می شود." />
      {dbError ? (
        <DashboardEmptyState variant="error" title="دیتابیس در دسترس نیست" hint="اتصال دیتابیس را بررسی کنید و دوباره تلاش کنید." />
      ) : (
        <div className="space-y-8">
          {families.map((family: (typeof families)[number] & { seo: { seoTitle: string | null; seoDescription: string | null; keywords: string | null; canonical: string | null; robotsTags: string | null } | null }) => (
            <TechniqueFamilyForm
              key={family.id}
              id={family.id}
              slug={family.slug}
              initial={{
                name: family.name,
                korean: family.korean,
                group: family.group,
                description: family.description,
                sortOrder: family.sortOrder,
                seoTitle: family.seo?.seoTitle ?? null,
                seoDescription: family.seo?.seoDescription ?? null,
                keywords: family.seo?.keywords ?? null,
                canonical: family.seo?.canonical ?? null,
                robotsTags: family.seo?.robotsTags ?? null,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
