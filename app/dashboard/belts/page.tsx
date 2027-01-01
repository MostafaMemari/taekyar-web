import type { Prisma } from "@prisma/client";

import { BeltForm } from "@/components/dashboard/belts/belt-form";
import { DashboardEmptyState } from "@/components/dashboard/shared/dashboard-empty-state";
import { DashboardPageHeader } from "@/components/dashboard/shared/dashboard-page-header";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata = { title: "کمربندها", robots: { index: false, follow: false } };

type BeltRow = Prisma.BeltGetPayload<{ include: { seo: true } }>;

function stringList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function conditions(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return [];
    const row = item as Record<string, unknown>;
    return typeof row.icon === "string" && typeof row.value === "string" && typeof row.label === "string"
      ? [{ icon: row.icon, value: row.value, label: row.label }]
      : [];
  });
}

function faq(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return [];
    const row = item as Record<string, unknown>;
    return typeof row.question === "string" && typeof row.answer === "string"
      ? [{ question: row.question, answer: row.answer }]
      : [];
  });
}

export default async function DashboardBeltsPage() {
  let belts: BeltRow[] = [];
  let dbError = false;
  try {
    belts = await prisma.belt.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      include: { seo: true },
    });
  } catch (error) {
    console.error("Failed to load dashboard belts", error);
    dbError = true;
  }
  const nextSortOrder = belts.reduce((max, belt) => Math.max(max, belt.sortOrder), -1) + 1;

  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="کمربندها"
        description="نام کمربند، فرم ها، توضیح، شرط های سن و زمان و آزمون، مسیر یادگیری، پرسش های رایج و سئوی هر مرحله را ویرایش کنید؛ تغییرها در صفحه کمربندها، صفحه هر کمربند و سایت مپ اعمال می شود."
      />
      {dbError ? (
        <DashboardEmptyState variant="error" title="دیتابیس در دسترس نیست" hint="اتصال دیتابیس را بررسی کنید و دوباره تلاش کنید." />
      ) : (
        <div className="space-y-10">
          {belts.map((belt) => (
            <BeltForm
              key={belt.id}
              id={belt.id}
              initial={{
                slug: belt.slug,
                name: belt.name,
                color: belt.color,
                poomsae: belt.poomsae,
                goal: belt.goal,
                tags: stringList(belt.tags),
                beltValues: stringList(belt.beltValues),
                conditions: conditions(belt.conditions),
                learningPathTitle: belt.learningPathTitle,
                learningPathDescription: belt.learningPathDescription,
                faq: faq(belt.faq),
                sortOrder: belt.sortOrder,
                seoTitle: belt.seo?.seoTitle ?? null,
                seoDescription: belt.seo?.seoDescription ?? null,
                keywords: belt.seo?.keywords ?? null,
                canonical: belt.seo?.canonical ?? null,
                robotsTags: belt.seo?.robotsTags ?? null,
              }}
            />
          ))}
          <BeltForm
            id={null}
            initial={{
              slug: "",
              name: "",
              color: "#101114",
              poomsae: "",
              goal: "",
              tags: [],
              beltValues: [],
              conditions: [],
              learningPathTitle: "",
              learningPathDescription: "",
              faq: [],
              sortOrder: nextSortOrder,
              seoTitle: null,
              seoDescription: null,
              keywords: null,
              canonical: null,
              robotsTags: null,
            }}
          />
        </div>
      )}
    </div>
  );
}
