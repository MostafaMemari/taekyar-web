import { CACHE_TAGS, cachedPublicData } from "@/lib/cache/server-cache";

import type { Prisma } from "@prisma/client";

import { BELT_PAGES, type BeltPageData } from "@/data/reference/belts";
import { prisma } from "@/lib/prisma";

type BeltRow = Prisma.BeltGetPayload<{ include: { seo: true } }>;

function stringList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function conditions(value: unknown): BeltPageData["conditions"] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return [];
    const row = item as Record<string, unknown>;
    if (typeof row.icon !== "string" || typeof row.value !== "string" || typeof row.label !== "string") return [];
    return [{ icon: row.icon, value: row.value, label: row.label }];
  });
}

function faq(value: unknown): BeltPageData["faq"] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return [];
    const row = item as Record<string, unknown>;
    if (typeof row.question !== "string" || typeof row.answer !== "string") return [];
    return [{ question: row.question, answer: row.answer }];
  });
}

function toBeltPageData(entry: BeltRow): BeltPageData {
  const fallback = BELT_PAGES.find((belt) => belt.slug === entry.slug);
  return {
    slug: entry.slug,
    name: entry.name,
    color: entry.color,
    poomsae: entry.poomsae,
    goal: entry.goal,
    seoTitle: entry.seo?.seoTitle ?? fallback?.seoTitle ?? `کمربند ${entry.name} تکواندو`,
    seoDescription: entry.seo?.seoDescription ?? fallback?.seoDescription ?? entry.goal,
    keywords: entry.seo?.keywords ?? fallback?.keywords ?? "",
    updatedAt: entry.updatedAt,
    canonical: entry.seo?.canonical ?? null,
    robotsTags: entry.seo?.robotsTags ?? null,
    learningPathTitle: entry.learningPathTitle,
    learningPathDescription: entry.learningPathDescription,
    faq: faq(entry.faq),
    tags: stringList(entry.tags),
    beltValues: stringList(entry.beltValues),
    conditions: conditions(entry.conditions),
  };
}

export const getBeltPages = cachedPublicData(
  "belt-pages-v1",
  async (): Promise<BeltPageData[]> => {
    const rows = await prisma.belt.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      include: { seo: true },
    });
    if (rows.length === 0) return BELT_PAGES;
    const bySlug = new Map(rows.map((row) => [row.slug, row]));
    const ordered: BeltPageData[] = [
      ...BELT_PAGES.map((fallback) => {
        const row = bySlug.get(fallback.slug);
        return row ? toBeltPageData(row) : fallback;
      }),
      ...rows
        .filter((row) => !BELT_PAGES.some((fallback) => fallback.slug === row.slug))
        .map(toBeltPageData),
    ];
    return ordered;
  },
  { tags: [CACHE_TAGS.belts, CACHE_TAGS.sitemap], fallback: () => BELT_PAGES },
);

export async function getBeltPage(slug: string): Promise<BeltPageData | undefined> {
  const belts = await getBeltPages();
  return belts.find((belt) => belt.slug === slug);
}
