import { cache } from "react";

import { CACHE_TAGS, cachedPublicData } from "@/lib/cache/server-cache";

import {
  TECHNIQUE_FAMILIES,
  type TechniqueDetail,
  type TechniqueFamilyData,
  type TechniqueItem,
} from "@/data/techniques";
import { TECHNIQUE_CONTENT } from "@/data/technique-details/index.ts";
import { prisma } from "@/lib/prisma";
import { normalizePersianValue } from "@/lib/text/normalize";

export interface TechniqueRecord {
  id?: number;
  seo?: import("@/lib/seo/seo").SeoOverrides | null;
  updatedAt?: Date;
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

const CANONICAL_BELT_BY_TECHNIQUE = new Map(
  TECHNIQUE_FAMILIES.flatMap((family) =>
    family.items.map((item) => [`${family.slug}/${item.slug}`, item.belt] as const),
  ),
);

export const FALLBACK_FAMILIES: TechniqueFamilyData[] = TECHNIQUE_FAMILIES.map((family) => ({
  ...family,
  items: family.items.map((item) => ({
    ...item,
    ...TECHNIQUE_CONTENT[`${family.slug}/${item.slug}`]?.item,
    slug: item.slug,
    belt: item.belt,
  })),
}));

export const TECHNIQUE_RECORDS: TechniqueRecord[] = FALLBACK_FAMILIES.flatMap((family) =>
  family.items.map((item) => ({
    family,
    item,
    detail: TECHNIQUE_CONTENT[`${family.slug}/${item.slug}`].detail,
    href: `/techniques/${family.slug}/${item.slug}`,
  })),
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
  updatedAt: Date;
  seo: import("@/lib/seo/seo").SeoOverrides | null;
  family: {
    slug: string;
    name: string;
    korean: string;
    group: string;
    description: string;
    image: string | null;
    imageAlt: string | null;
    videoUrl: string | null;
    seo: import("@/lib/seo/seo").SeoOverrides | null;
  };
}

function mapRow(row: DbTechniqueRow, familyItems: TechniqueItem[]): TechniqueRecord {
  const family: TechniqueFamilyData = { ...row.family, items: familyItems };
  const item: TechniqueItem = {
    slug: row.slug,
    name: row.name,
    korean: row.korean,
    latin: row.latin,
    belt: CANONICAL_BELT_BY_TECHNIQUE.get(`${row.family.slug}/${row.slug}`) ?? row.belt,
    level: row.level,
    uses: asStringArray(row.uses),
    hint: row.hint,
    image: null,
    imageAlt: null,
    videoUrl: row.videoUrl,
  };
  const fallback = TECHNIQUE_CONTENT[`${family.slug}/${item.slug}`]?.detail;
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
  const movements = asArray<NonNullable<TechniqueDetail["movements"]>[number]>(extras.movements);

  return normalizePersianValue({
    id: row.id,
    seo: row.seo,
    updatedAt: row.updatedAt,
    family,
    item,
    href: `/techniques/${family.slug}/${item.slug}`,
    detail: {
      summary: row.summary?.trim() ? row.summary : (fallback?.summary ?? item.hint),
      phases: phases.length > 0 ? phases : (fallback?.phases ?? []),
      steps: steps.length > 0 ? steps : (fallback?.steps ?? []),
      coachPoints: coachPoints.length > 0 ? coachPoints : (fallback?.coachPoints ?? []),
      mistakes: mistakes.length > 0 ? mistakes : (fallback?.mistakes ?? []),
      dose: dose.length > 0 ? dose : (fallback?.dose ?? []),
      doseMetrics: doseMetrics.length > 0 ? doseMetrics : fallback?.doseMetrics,
      doseNote: typeof extras.doseNote === "string" ? extras.doseNote : fallback?.doseNote,
      combinations: combinations.length > 0 ? combinations : (fallback?.combinations ?? []),
      combinationsNote:
        typeof extras.combinationsNote === "string" ? extras.combinationsNote : fallback?.combinationsNote,
      mastery: mastery.length > 0 ? mastery : (fallback?.mastery ?? []),
      related: related.length > 0 ? related : fallback?.related,
      movements: movements.length > 0 ? movements : fallback?.movements,
      movementsSource:
        typeof extras.movementsSource === "string" ? extras.movementsSource : fallback?.movementsSource,
    },
  });
}

const loadDbRecords = cachedPublicData(
  "technique-records-v1",
  async (): Promise<TechniqueRecord[] | null> => {
  if (!process.env.DATABASE_URL) return null;
  const rows = await prisma.technique.findMany({
      where: {
        status: "PUBLISHED",
        OR: TECHNIQUE_FAMILIES.flatMap((family) =>
          family.items.map((item) => ({ family: { slug: family.slug }, slug: item.slug })),
        ),
      },
      orderBy: [{ family: { sortOrder: "asc" } }, { sortOrder: "asc" }, { id: "asc" }],
      include: { family: { include: { seo: true } }, seo: true },
    });
    if (rows.length === 0) return null;
    const itemsByFamily = new Map<string, TechniqueItem[]>();
    for (const row of rows) {
      const list = itemsByFamily.get(row.family.slug) ?? [];
      list.push(normalizePersianValue({
        slug: row.slug,
        name: row.name,
        korean: row.korean,
        latin: row.latin,
        belt: CANONICAL_BELT_BY_TECHNIQUE.get(`${row.family.slug}/${row.slug}`) ?? row.belt,
        level: row.level,
        uses: asStringArray(row.uses),
        hint: row.hint,
        image: null,
        imageAlt: null,
        videoUrl: row.videoUrl,
      }));
      itemsByFamily.set(row.family.slug, list);
    }
    return rows.map((row: DbTechniqueRow) => mapRow(row, itemsByFamily.get(row.family.slug) ?? []));
  },
  {
    tags: [CACHE_TAGS.techniques, CACHE_TAGS.techniqueFamilies, CACHE_TAGS.belts, CACHE_TAGS.search, CACHE_TAGS.sitemap],
    fallback: null,
  },
);

export async function getTechniqueRecords(): Promise<TechniqueRecord[]> {
  return (await loadDbRecords()) ?? TECHNIQUE_RECORDS;
}

interface DbTechniqueFamilyRow {
  updatedAt: Date;
  slug: string;
  name: string;
  korean: string;
  group: string;
  description: string;
  image: string | null;
  imageAlt: string | null;
  videoUrl: string | null;
  seo: import("@/lib/seo/seo").SeoOverrides | null;
}

const loadDbFamilies = cachedPublicData(
  "technique-families-v1",
  async (): Promise<TechniqueFamilyData[] | null> => {
  if (!process.env.DATABASE_URL) return null;
  const rows = await prisma.techniqueFamily.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      include: { seo: true },
    });
    if (rows.length === 0) return null;
    return rows.map((row: DbTechniqueFamilyRow) => normalizePersianValue({
      slug: row.slug,
      name: row.name,
      korean: row.korean,
      group: row.group,
      description: row.description,
      image: row.image,
      imageAlt: row.imageAlt,
      videoUrl: row.videoUrl,
      updatedAt: row.updatedAt,
      seo: row.seo,
      items: [],
    }));
  },
  {
    tags: [CACHE_TAGS.techniques, CACHE_TAGS.techniqueFamilies, CACHE_TAGS.belts, CACHE_TAGS.search, CACHE_TAGS.sitemap],
    fallback: null,
  },
);

export const getTechniqueFamilies = cache(async (): Promise<TechniqueFamilyData[]> => {
  const [records, dbFamilies] = await Promise.all([loadDbRecords(), loadDbFamilies()]);
  if (!dbFamilies) {
    if (!records) return FALLBACK_FAMILIES;
    const families = new Map<string, TechniqueFamilyData>();
    for (const record of records) {
      if (!families.has(record.family.slug)) families.set(record.family.slug, record.family);
    }
    return Array.from(families.values());
  }
  const itemsByFamily = new Map<string, TechniqueItem[]>();
  for (const record of records ?? []) {
    const list = itemsByFamily.get(record.family.slug) ?? [];
    if (!list.some((item) => item.slug === record.item.slug)) list.push(record.item);
    itemsByFamily.set(record.family.slug, list);
  }
  return dbFamilies.map((family) => ({
    ...family,
    items: itemsByFamily.get(family.slug) ?? [],
  }));
});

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

export async function getTechniqueSearchItems(): Promise<TechniqueSearchItem[]> {
  const records = (await loadDbRecords()) ?? TECHNIQUE_RECORDS;
  return records.map((record) => ({
    name: record.item.name,
    kr: record.item.korean,
    fam: record.family.name,
    href: record.href,
  }));
}
