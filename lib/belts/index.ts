import { cache } from "react";

import { BELT_PAGES, type BeltPageData } from "@/data/reference/belts";
import { prisma } from "@/lib/prisma";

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

export const getBeltPages = cache(async (): Promise<BeltPageData[]> => {
  try {
    const rows = await prisma.belt.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      include: { seo: true },
    });
    if (rows.length === 0) return BELT_PAGES;
    const bySlug = new Map(rows.map((row) => [row.slug, row]));
    const ordered = [
      ...BELT_PAGES.flatMap((fallback) => {
        const row = bySlug.get(fallback.slug);
        return row ? [row] : [fallback];
      }),
      ...rows.filter((row) => !BELT_PAGES.some((fallback) => fallback.slug === row.slug)),
    ];
    return ordered.map((entry) => {
      if (!("id" in entry)) return entry;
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
        canonical: entry.seo?.canonical ?? null,
        robotsTags: entry.seo?.robotsTags ?? null,
        learningPathTitle: entry.learningPathTitle,
        learningPathDescription: entry.learningPathDescription,
        faq: faq(entry.faq),
        tags: stringList(entry.tags),
        beltValues: stringList(entry.beltValues),
        conditions: conditions(entry.conditions),
      };
    });
  } catch (error) {
    console.error("Failed to load belts", error);
    return BELT_PAGES;
  }
});

export async function getBeltPage(slug: string): Promise<BeltPageData | undefined> {
  const belts = await getBeltPages();
  return belts.find((belt) => belt.slug === slug);
}
