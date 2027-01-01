import { CACHE_TAGS, cachedPublicData } from "@/lib/cache/server-cache";

import { prisma } from "@/lib/prisma";
import { PUBLIC_POST_WHERE } from "./posts";
import { TECHNIQUE_FAMILIES } from "@/data/techniques";
import { getTechniqueFamilies, getTechniqueRecords } from "@/lib/techniques";
import { getBeltPages } from "@/lib/belts";
import { parseRobotsTags } from "@/lib/seo/seo";
import { SITE_URL } from "@/lib/site/site";
import { r2PublicUrl } from "@/lib/media/r2-url";
import { resolveArticleCover } from "./article-covers";

export const SITEMAP_URLS_PER_FILE = 50_000;

function isIndexable(seo: { canonical?: string | null; robotsTags?: string | null } | null | undefined, ownPath: string): boolean {
  if (parseRobotsTags(seo?.robotsTags)?.index === false) return false;
  const canonical = seo?.canonical?.trim();
  if (!canonical) return true;
  const canonicalPath = canonical.startsWith(SITE_URL) ? canonical.slice(SITE_URL.length) || "/" : canonical;
  return canonicalPath === ownPath;
}

export interface SitemapSectionCounts {
  blog: number;
  categories: number;
  tags: number;
  pages: number;
}

export interface SitemapIndexEntry {
  id: string;
  lastmod: Date | null;
}

export function buildSitemapSectionIds(counts: SitemapSectionCounts): string[] {
  const ids: string[] = [];
  const sections: [name: string, count: number][] = [
    ["pages", SITEMAP_PAGES.length + counts.pages],
    ["blog", counts.blog],
    ["categories", counts.categories],
    ["tags", counts.tags],
  ];
  for (const [name, count] of sections) {
    const chunks = Math.max(1, Math.ceil(count / SITEMAP_URLS_PER_FILE));
    for (let chunk = 1; chunk <= chunks; chunk += 1) {
      ids.push(chunk === 1 ? name : `${name}-${chunk}`);
    }
  }
  return ids;
}

export const getSitemapSectionCounts = cachedPublicData(
  "sitemap-section-counts-v2",
  async (): Promise<SitemapSectionCounts> => {
    const [blog, categories, tags, pages] = await Promise.all([
      prisma.post.count({ where: PUBLIC_POST_WHERE }),
      prisma.category.count(),
      prisma.tag.count(),
      prisma.page.count({ where: { status: "PUBLISHED" } }),
    ]);
    return { blog, categories, tags, pages };
  },
  {
    tags: [CACHE_TAGS.sitemap, CACHE_TAGS.posts, CACHE_TAGS.categories, CACHE_TAGS.tags, CACHE_TAGS.pages],
    fallback: { blog: 0, categories: 0, tags: 0, pages: 0 },
  },
);

export const getSitemapIndexEntries = cachedPublicData(
  "sitemap-index-entries-v2",
  async (): Promise<SitemapIndexEntry[]> => {
    const [counts, blog, categories, tags, pages, techniques, families, belts] = await Promise.all([
      getSitemapSectionCounts(),
      prisma.post.aggregate({ _max: { updatedAt: true }, where: PUBLIC_POST_WHERE }),
      prisma.category.aggregate({ _max: { updatedAt: true } }),
      prisma.tag.aggregate({ _max: { updatedAt: true } }),
      prisma.page.aggregate({ _max: { updatedAt: true }, where: { status: "PUBLISHED" } }),
      prisma.technique.aggregate({ _max: { updatedAt: true }, where: { status: "PUBLISHED" } }),
      prisma.techniqueFamily.aggregate({ _max: { updatedAt: true } }),
      prisma.belt.aggregate({ _max: { updatedAt: true } }),
    ]);
    const pageDates = [pages._max.updatedAt, techniques._max.updatedAt, families._max.updatedAt, belts._max.updatedAt].filter((date): date is Date => Boolean(date));
    const lastmods: Record<string, Date | null> = {
      blog: blog._max.updatedAt,
      categories: categories._max.updatedAt,
      tags: tags._max.updatedAt,
      pages: pageDates.length > 0 ? new Date(Math.max(...pageDates.map((date) => date.getTime()))) : null,
    };
    return buildSitemapSectionIds(counts).map((id) => ({ id, lastmod: lastmods[id.split("-")[0]] ?? null }));
  },
  {
    tags: [CACHE_TAGS.sitemap, CACHE_TAGS.posts, CACHE_TAGS.categories, CACHE_TAGS.tags, CACHE_TAGS.pages, CACHE_TAGS.techniques, CACHE_TAGS.belts],
    fallback: [],
  },
);

export interface SitemapSlugEntry {
  slug: string;
  updatedAt: Date;
  image?: string;
}

export const getBlogSitemapEntries = cachedPublicData(
  "blog-sitemap-entries-v3",
  async (chunk: number): Promise<SitemapSlugEntry[]> => {
    const posts = await prisma.post.findMany({
      where: PUBLIC_POST_WHERE,
      orderBy: { id: "asc" },
      select: { slug: true, updatedAt: true, coverImage: true, seo: { select: { canonical: true, robotsTags: true } } },
      skip: (chunk - 1) * SITEMAP_URLS_PER_FILE,
      take: SITEMAP_URLS_PER_FILE,
    });
    return posts.filter((post) => isIndexable(post.seo, `/blog/${post.slug}`)).map((post) => {
      const cover = resolveArticleCover(post.slug, post.coverImage, null);
      return { slug: post.slug, updatedAt: post.updatedAt, image: cover.coverImage ? r2PublicUrl(cover.coverImage) || undefined : undefined };
    }).sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  },
  { tags: [CACHE_TAGS.sitemap, CACHE_TAGS.posts], fallback: [] },
);

export interface SitemapPathEntry {
  path: string;
  updatedAt: Date;
  image?: string;
}

export const getCategorySitemapEntries = cachedPublicData(
  "category-sitemap-entries-v2",
  async (chunk: number): Promise<SitemapPathEntry[]> => {
    const categories = await prisma.category.findMany({
      orderBy: { id: "asc" },
      select: { path: true, updatedAt: true, image: true, description: true, seo: { select: { canonical: true, robotsTags: true } }, _count: { select: { posts: { where: PUBLIC_POST_WHERE }, children: true } } },
      skip: (chunk - 1) * SITEMAP_URLS_PER_FILE,
      take: SITEMAP_URLS_PER_FILE,
    });
    return categories.filter((category) => isIndexable(category.seo, `/blog/category/${category.path}`) && (category._count.posts > 0 || category._count.children > 0 || Boolean(category.description?.trim()))).map((category) => ({ path: category.path, updatedAt: category.updatedAt, image: category.image ? r2PublicUrl(category.image) || undefined : undefined })).sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  },
  { tags: [CACHE_TAGS.sitemap, CACHE_TAGS.categories], fallback: [] },
);

export const getTagSitemapEntries = cachedPublicData(
  "tag-sitemap-entries-v2",
  async (chunk: number): Promise<SitemapSlugEntry[]> => {
    const tags = await prisma.tag.findMany({
      orderBy: { id: "asc" },
      select: { slug: true, updatedAt: true, image: true, description: true, seo: { select: { canonical: true, robotsTags: true } }, _count: { select: { posts: { where: PUBLIC_POST_WHERE } } } },
      skip: (chunk - 1) * SITEMAP_URLS_PER_FILE,
      take: SITEMAP_URLS_PER_FILE,
    });
    return tags.filter((tag) => isIndexable(tag.seo, `/blog/tag/${tag.slug}`) && (tag._count.posts > 0 || Boolean(tag.description?.trim()))).map((tag) => ({ slug: tag.slug, updatedAt: tag.updatedAt, image: tag.image ? r2PublicUrl(tag.image) || undefined : undefined })).sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  },
  { tags: [CACHE_TAGS.sitemap, CACHE_TAGS.tags], fallback: [] },
);

export const SITEMAP_PAGES: readonly SitemapPageEntry[] = [
  { path: "/", changeFrequency: "weekly" as const, priority: 1 },
  { path: "/techniques", changeFrequency: "weekly" as const, priority: 0.9 },
  ...TECHNIQUE_FAMILIES.flatMap((family) => [
    { path: `/techniques/${family.slug}`, changeFrequency: "weekly" as const, priority: 0.8 },
    ...family.items.map((item) => ({
      path: `/techniques/${family.slug}/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]),
  { path: "/blog", changeFrequency: "weekly" as const, priority: 0.8 },
  { path: "/belts", changeFrequency: "weekly" as const, priority: 0.8 },
  { path: "/app", changeFrequency: "weekly" as const, priority: 0.8 },
  { path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/collab", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/faq", changeFrequency: "weekly" as const, priority: 0.8 },
];

export interface SitemapPageEntry {
  path: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
  lastmod?: Date | null;
  image?: string;
}

export const getSitemapPages = cachedPublicData<[], SitemapPageEntry[]>(
  "sitemap-pages-v1",
  async (): Promise<SitemapPageEntry[]> => {
  const [families, records, belts] = await Promise.all([
    getTechniqueFamilies().catch(() => TECHNIQUE_FAMILIES),
    getTechniqueRecords().catch(() => []),
    getBeltPages().catch(() => []),
  ]);
  const recordByHref = new Map(records.map((record) => [record.href, record]));
  return [
    { path: "/", changeFrequency: "weekly" as const, priority: 1 },
    { path: "/techniques", changeFrequency: "weekly" as const, priority: 0.9 },
    ...families.flatMap((family) => [
      ...(isIndexable(family.seo, `/techniques/${family.slug}`) ? [{ path: `/techniques/${family.slug}`, changeFrequency: "weekly" as const, priority: 0.8, lastmod: family.updatedAt ?? null, image: family.image ? r2PublicUrl(family.image) || undefined : undefined }] : []),
      ...family.items
        .filter((item) => isIndexable(recordByHref.get(`/techniques/${family.slug}/${item.slug}`)?.seo, `/techniques/${family.slug}/${item.slug}`))
        .map((item) => ({
          path: `/techniques/${family.slug}/${item.slug}`,
          changeFrequency: "monthly" as const,
          priority: 0.7,
          lastmod: recordByHref.get(`/techniques/${family.slug}/${item.slug}`)?.updatedAt ?? null,
          image: undefined,
        })),
    ]),
    { path: "/blog", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/belts", changeFrequency: "weekly" as const, priority: 0.8 },
    ...belts
      .filter((belt) => isIndexable({ canonical: belt.canonical, robotsTags: belt.robotsTags }, `/belts/${belt.slug}`))
      .map((belt) => ({ path: `/belts/${belt.slug}`, changeFrequency: "weekly" as const, priority: 0.8, lastmod: belt.updatedAt ?? null, image: undefined })),
    { path: "/app", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/contact", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/collab", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/faq", changeFrequency: "weekly" as const, priority: 0.8 },
  ];
  },
  {
    tags: [CACHE_TAGS.sitemap, CACHE_TAGS.techniques, CACHE_TAGS.techniqueFamilies, CACHE_TAGS.belts, CACHE_TAGS.pages],
    fallback: (): SitemapPageEntry[] => SITEMAP_PAGES.map((page) => ({ path: page.path, changeFrequency: page.changeFrequency, priority: page.priority })),
  },
);
