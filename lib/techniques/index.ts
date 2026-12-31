import { cache } from "react";

import {
  TECHNIQUE_DETAILS,
  TECHNIQUE_FAMILIES,
  type TechniqueDetail,
  type TechniqueFamilyData,
  type TechniqueItem,
} from "@/data/techniques";
import { prisma } from "@/lib/prisma";
import { DOLLYO_SPACE_DETAIL } from "@/data/reference/space";

export interface TechniqueRecord {
  id?: number;
  family: TechniqueFamilyData;
  item: TechniqueItem;
  detail: TechniqueDetail;
  href: string;
}

export interface TechniqueSearchItem {
  name: string;
  kr: string;
  fam: string;
  href: string | null;
}

function genericDetail(family: TechniqueFamilyData, item: TechniqueItem): TechniqueDetail {
  return {
    summary: `${item.name} از خانواده ${family.name} است. ${item.hint} این صفحه راهنمای پایه اجرای فن است و با تمرین زیر نظر مربی کامل می‌شود.`,
    phases: [
      { title: "آماده‌سازی", description: "در وضعیت شروع بایست، نگاه روی هدف و بدن آماده حرکت بعدی باشد." },
      { title: "اجرا", description: item.hint },
      { title: "پایان و بازگشت", description: "حرکت را کنترل‌شده تمام کن و بدون به‌هم خوردن تعادل به وضعیت آماده برگرد." },
    ],
    steps: [
      { description: "وضعیت شروع و جهت بدن را درست کن." },
      { description: item.hint },
      { description: "در نقطه پایان یک لحظه مکث کن تا مسیر حرکت را حس کنی." },
      { description: "آهسته و کنترل‌شده به وضعیت آماده برگرد." },
      { description: "همین اجرا را با سمت دیگر بدن هم تکرار کن." },
    ],
    coachPoints: [
      "اول دقت مسیر را درست کن، بعد سرعت را بالا ببر.",
      "تنفس را در لحظه اجرا کوتاه و کنترل‌شده بیرون بده.",
      "اگر تعادل به‌هم خورد، دامنه حرکت را کمتر و اجرا را آهسته‌تر کن.",
    ],
    mistakes: [
      {
        title: "عجله در اجرا",
        fix: "حرکت را به بخش‌های کوچک تقسیم کن و هر بخش را جدا تمرین کن.",
        drill: "سه ست شش‌تایی آهسته با مکث در نقطه پایان.",
      },
      {
        title: "از دست رفتن تعادل در پایان",
        fix: "نگاه را روی یک نقطه ثابت نگه دار و بازگشت را بخشی از فن بدان.",
        drill: "اجرا و مکث دوثانیه‌ای در وضعیت آماده، چهار ست هر سمت.",
      },
    ],
    dose: [
      { level: "مبتدی", prescription: "۳ ست × ۶ تکرار هر سمت، استراحت ۶۰ ثانیه" },
      { level: "متوسط", prescription: "۴ ست × ۱۰ تکرار هر سمت، استراحت ۴۵ ثانیه" },
      { level: "پیشرفته", prescription: "۵ ست × ۱۲ تکرار با سرعت کنترل‌شده، استراحت ۴۰ ثانیه" },
    ],
    combinations: [`${item.name} + بازگشت به گارد`, `${item.name} در ترکیب با فن خانواده ${family.name}`],
    mastery: [
      "مسیر حرکت را بدون مکث اضافه اجرا می‌کنم.",
      "در پایان حرکت تعادلم حفظ می‌شود.",
      "هر دو سمت بدن را با کیفیت نزدیک به هم اجرا می‌کنم.",
      "بدون درد مفصلی و با تنفس کنترل‌شده تمرین می‌کنم.",
    ],
  };
}

export const FALLBACK_FAMILIES: TechniqueFamilyData[] = TECHNIQUE_FAMILIES;

export const TECHNIQUE_RECORDS: TechniqueRecord[] = TECHNIQUE_FAMILIES.flatMap((family) =>
  family.items.map((item) => {
    const isDollyo = family.slug === "chagi" && item.slug === "dollyo-chagi";
    return {
      family,
      item: isDollyo
        ? { ...item, belt: "زرد به بالا", level: "مبتدی تا پیشرفته", uses: ["کیوروگی", "پومسه", "آزمون"] }
        : item,
      detail: isDollyo
        ? DOLLYO_SPACE_DETAIL
        : (TECHNIQUE_DETAILS[`${family.slug}/${item.slug}`] ?? genericDetail(family, item)),
      href: `/techniques/${family.slug}/${item.slug}`,
    };
  }),
);

function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

function asStringArray(value: unknown): string[] {
  return asArray<unknown>(value).filter((item): item is string => typeof item === "string");
}

interface DbTechniqueRow {
  id: number;
  slug: string;
  name: string;
  korean: string;
  latin: string;
  belt: string;
  level: string;
  uses: unknown;
  hint: string;
  summary: string | null;
  image: string | null;
  imageAlt: string | null;
  videoUrl: string | null;
  phases: unknown;
  steps: unknown;
  coachPoints: unknown;
  mistakes: unknown;
  dose: unknown;
  combinations: unknown;
  mastery: unknown;
  extras: unknown;
  family: {
    slug: string;
    name: string;
    korean: string;
    group: string;
    description: string;
  };
}

function mapRow(row: DbTechniqueRow, familyItems: TechniqueItem[]): TechniqueRecord {
  const family: TechniqueFamilyData = { ...row.family, items: familyItems };
  const item: TechniqueItem = {
    slug: row.slug,
    name: row.name,
    korean: row.korean,
    latin: row.latin,
    belt: row.belt,
    level: row.level,
    uses: asStringArray(row.uses),
    hint: row.hint,
    image: row.image,
    imageAlt: row.imageAlt,
    videoUrl: row.videoUrl,
  };
  const fallback = genericDetail(family, item);
  const extras =
    row.extras && typeof row.extras === "object" && !Array.isArray(row.extras)
      ? (row.extras as Record<string, unknown>)
      : {};
  const phases = asArray<TechniqueDetail["phases"][number]>(row.phases);
  const steps = asArray<TechniqueDetail["steps"][number]>(row.steps);
  const mistakes = asArray<TechniqueDetail["mistakes"][number]>(row.mistakes);
  const dose = asArray<TechniqueDetail["dose"][number]>(row.dose);
  const combinations = asArray<string | string[]>(row.combinations);
  const coachPoints = asStringArray(row.coachPoints);
  const mastery = asStringArray(row.mastery);
  const doseMetrics = asArray<{ value: string; label: string }>(extras.doseMetrics);
  const related = asArray<NonNullable<TechniqueDetail["related"]>[number]>(extras.related);

  return {
    id: row.id,
    family,
    item,
    href: `/techniques/${family.slug}/${item.slug}`,
    detail: {
      summary: row.summary?.trim() ? row.summary : fallback.summary,
      phases: phases.length > 0 ? phases : fallback.phases,
      steps: steps.length > 0 ? steps : fallback.steps,
      coachPoints: coachPoints.length > 0 ? coachPoints : fallback.coachPoints,
      mistakes: mistakes.length > 0 ? mistakes : fallback.mistakes,
      dose: dose.length > 0 ? dose : fallback.dose,
      doseMetrics: doseMetrics.length > 0 ? doseMetrics : undefined,
      doseNote: typeof extras.doseNote === "string" ? extras.doseNote : undefined,
      combinations: combinations.length > 0 ? combinations : fallback.combinations,
      combinationsNote:
        typeof extras.combinationsNote === "string" ? extras.combinationsNote : undefined,
      mastery: mastery.length > 0 ? mastery : fallback.mastery,
      related: related.length > 0 ? related : undefined,
    },
  };
}

const loadDbRecords = cache(async (): Promise<TechniqueRecord[] | null> => {
  if (!process.env.DATABASE_URL) return null;
  try {
    const rows = await prisma.technique.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ family: { sortOrder: "asc" } }, { sortOrder: "asc" }, { id: "asc" }],
      include: { family: true },
    });
    if (rows.length === 0) return null;
    const itemsByFamily = new Map<string, TechniqueItem[]>();
    for (const row of rows) {
      const list = itemsByFamily.get(row.family.slug) ?? [];
      list.push({
        slug: row.slug,
        name: row.name,
        korean: row.korean,
        latin: row.latin,
        belt: row.belt,
        level: row.level,
        uses: asStringArray(row.uses),
        hint: row.hint,
        image: row.image,
        imageAlt: row.imageAlt,
        videoUrl: row.videoUrl,
      });
      itemsByFamily.set(row.family.slug, list);
    }
    return rows.map((row: DbTechniqueRow) => mapRow(row, itemsByFamily.get(row.family.slug) ?? []));
  } catch (error) {
    console.error("Failed to load techniques from database; using fallback data", error);
    return null;
  }
});

export async function getTechniqueRecords(): Promise<TechniqueRecord[]> {
  return (await loadDbRecords()) ?? TECHNIQUE_RECORDS;
}

export async function getTechniqueFamilies(): Promise<TechniqueFamilyData[]> {
  const records = await loadDbRecords();
  if (!records) return FALLBACK_FAMILIES;
  const families = new Map<string, TechniqueFamilyData>();
  for (const record of records) {
    if (!families.has(record.family.slug)) families.set(record.family.slug, record.family);
  }
  return Array.from(families.values());
}

export async function getTechnique(familySlug: string, slug: string) {
  const records = await getTechniqueRecords();
  return records.find(
    (record) => record.family.slug === familySlug && record.item.slug === slug,
  );
}

export function getTechniqueDetail(record: TechniqueRecord): TechniqueDetail {
  return record.detail;
}

export async function relatedTechniques(record: TechniqueRecord, count = 3) {
  const records = await getTechniqueRecords();
  return records
    .filter(
      (item) => item.family.slug === record.family.slug && item.item.slug !== record.item.slug,
    )
    .slice(0, count);
}

export async function getTechniqueSearchItems(): Promise<TechniqueSearchItem[] | null> {
  const records = await loadDbRecords();
  if (!records) return null;
  return records.map((record) => ({
    name: record.item.name,
    kr: record.item.korean,
    fam: record.family.name,
    href: record.href,
  }));
}
