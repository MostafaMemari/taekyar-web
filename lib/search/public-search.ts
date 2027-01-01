import { blogSearchWhere, normalizeBlogQuery } from "@/lib/blog/archive";
import { CACHE_TAGS, cachedPublicData } from "@/lib/cache/server-cache";
import { PUBLIC_POST_WHERE } from "@/lib/blog/posts";
import { prisma } from "@/lib/prisma";
import { getTechniqueRecords } from "@/lib/techniques";
import type { PublicSearchKind, PublicSearchResult } from "./public-search-types";

function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .replaceAll("ي", "ی")
    .replaceAll("ك", "ک")
    .replaceAll("ة", "ه")
    .replaceAll("ؤ", "و")
    .replace(/[\u200c\u200d]/g, " ")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/\s+/g, " ")
    .trim();
}

function scoreText(query: string, values: Array<{ value: string; weight: number }>): number {
  const terms = normalizeSearchText(query).split(" ").filter(Boolean);
  const normalizedValues = values.map(({ value, weight }) => ({
    value: normalizeSearchText(value),
    weight,
  }));
  const haystack = normalizedValues.map(({ value }) => value).join(" ");
  if (!terms.every((term) => haystack.includes(term))) return 0;
  return normalizedValues.reduce((score, { value, weight }) => {
    if (!value) return score;
    if (value === normalizeSearchText(query)) return score + weight * 3;
    if (value.startsWith(normalizeSearchText(query))) return score + weight * 2;
    return terms.some((term) => value.includes(term)) ? score + weight : score;
  }, 0);
}

async function searchTechniques(query: string, limit: number): Promise<PublicSearchResult[]> {
  const records = await getTechniqueRecords();
  return records
    .map((record) => ({
      score: scoreText(query, [
        { value: record.item.name, weight: 40 },
        { value: record.item.latin, weight: 30 },
        { value: record.item.korean, weight: 30 },
        { value: record.family.name, weight: 18 },
        { value: record.family.group, weight: 14 },
        { value: record.item.belt, weight: 10 },
        { value: record.item.hint, weight: 6 },
      ]),
      result: {
        id: `technique:${record.family.slug}/${record.item.slug}`,
        kind: "technique" as const,
        title: record.item.name,
        subtitle: `${record.item.latin} · کمربند ${record.item.belt}`,
        badge: record.family.name,
        href: record.href,
      },
    }))
    .filter(({ score }) => score > 0)
    .sort((first, second) => second.score - first.score || first.result.title.localeCompare(second.result.title, "fa"))
    .slice(0, limit)
    .map(({ result }) => result);
}

interface ArticleSearchRow {
  slug: string;
  title: string;
  excerpt: string | null;
  categories: Array<{ name: string }>;
}

async function searchArticles(query: string, limit: number): Promise<PublicSearchResult[]> {
  if (!process.env.DATABASE_URL) return [];
  const posts: ArticleSearchRow[] = await prisma.post.findMany({
      where: { ...PUBLIC_POST_WHERE, ...blogSearchWhere(query) },
      orderBy: [{ date: "desc" }, { createdAt: "desc" }, { id: "desc" }],
      take: limit * 2,
      select: {
        slug: true,
        title: true,
        excerpt: true,
        categories: { select: { name: true }, orderBy: { id: "asc" }, take: 1 },
      },
    });
    return posts
      .map((post) => ({
        score: scoreText(query, [
          { value: post.title, weight: 40 },
          { value: post.categories[0]?.name ?? "", weight: 18 },
          { value: post.excerpt ?? "", weight: 8 },
          { value: post.slug, weight: 6 },
        ]),
        result: {
          id: `article:${post.slug}`,
          kind: "article" as const,
          title: post.title,
          subtitle: post.categories[0]?.name ?? "مجله تک یار",
          badge: "مقاله",
          href: `/blog/${post.slug}`,
        },
      }))
      .filter(({ score }) => score > 0)
      .sort((first, second) => second.score - first.score || first.result.title.localeCompare(second.result.title, "fa"))
      .slice(0, limit)
      .map(({ result }) => result);
}

export const searchPublicContent = cachedPublicData<
  [string, PublicSearchKind, number],
  { query: string; results: PublicSearchResult[] }
>(
  "public-search-v2",
  async (
    rawQuery: string,
    kind: PublicSearchKind,
    rawLimit: number,
  ): Promise<{ query: string; results: PublicSearchResult[] }> => {
  const query = normalizeBlogQuery(rawQuery);
  const limit = Math.min(Math.max(Math.trunc(rawLimit) || 8, 1), 12);
  if (query.length < 2) return { query, results: [] };
  const [techniques, articles] = await Promise.all([
    kind === "article" ? Promise.resolve([]) : searchTechniques(query, limit),
    kind === "technique" ? Promise.resolve([]) : searchArticles(query, limit),
  ]);
  const results = kind === "all"
    ? [...techniques.slice(0, Math.ceil(limit * 0.65)), ...articles].slice(0, limit)
    : [...techniques, ...articles].slice(0, limit);
    return { query, results };
  },
  {
    tags: [CACHE_TAGS.search, CACHE_TAGS.posts, CACHE_TAGS.categories, CACHE_TAGS.techniques, CACHE_TAGS.techniqueFamilies],
    revalidate: 300,
    fallback: (rawQuery: string) => ({ query: normalizeBlogQuery(rawQuery), results: [] }),
  },
);
