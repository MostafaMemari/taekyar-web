import type { Prisma } from "@prisma/client";

import { DashboardEmptyState } from "@/components/dashboard/shared/dashboard-empty-state";
import { DashboardPageHeader } from "@/components/dashboard/shared/dashboard-page-header";
import { TechniqueFamilyForm } from "@/components/dashboard/techniques/technique-family-form";
import { resolveCoverImage } from "@/lib/media/cover-image";
import { prisma } from "@/lib/prisma";
import { getTechniqueFamilyOptions } from "@/lib/techniques/families";

export const dynamic = "force-dynamic";
export const metadata = { title: "خانواده های فن", robots: { index: false, follow: false } };

type FamilyRow = Prisma.TechniqueFamilyGetPayload<{
  include: { seo: true; _count: { select: { techniques: true } } };
}>;

export default async function TechniqueFamiliesPage() {
  let families: FamilyRow[] = [];
  let dbError = false;
  try {
    await getTechniqueFamilyOptions();
    families = await prisma.techniqueFamily.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      include: { seo: true, _count: { select: { techniques: true } } },
    });
  } catch (error) {
    console.error("Failed to load technique families", error);
    dbError = true;
  }

  const nextSortOrder = families.reduce((max, family) => Math.max(max, family.sortOrder), -1) + 1;

  return (
    <div className="space-y-5">
      <DashboardPageHeader title="خانواده های فن" description="خانواده تازه اضافه کنید و نامک، نام، گروه، توضیح، عکس هیرو، لینک فیلم، ترتیب و سئوی خانواده های فن را ویرایش کنید؛ تغییرها در سایت و سایت مپ اعمال می شود." />
      {dbError ? (
        <DashboardEmptyState variant="error" title="دیتابیس در دسترس نیست" hint="اتصال دیتابیس را بررسی کنید و دوباره تلاش کنید." />
      ) : (
        <div className="space-y-10">
          <TechniqueFamilyForm
            id={null}
            initial={{
              slug: "",
              name: "",
              korean: "",
              group: "",
              description: "",
              image: null,
              imageAlt: null,
              videoUrl: null,
              sortOrder: nextSortOrder,
              seoTitle: null,
              seoDescription: null,
              keywords: null,
              canonical: null,
              robotsTags: null,
            }}
          />
          {families.map((family) => (
            <TechniqueFamilyForm
              key={family.id}
              id={family.id}
              initialImageUrl={resolveCoverImage(family.image)}
              techniqueCount={family._count.techniques}
              initial={{
                slug: family.slug,
                name: family.name,
                korean: family.korean,
                group: family.group,
                description: family.description,
                image: family.image,
                imageAlt: family.imageAlt,
                videoUrl: family.videoUrl,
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
