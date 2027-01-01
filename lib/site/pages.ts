import { cache } from "react";

import { CACHE_TAGS, cachedPublicData } from "@/lib/cache/server-cache";
import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import type { PostPublishStatus } from "@/lib/admin/types";
import { parsePostHtml } from "@/lib/blog/post-content";
import { normalizePersianValue } from "@/lib/text/normalize";
import { parseRobotsTags } from "@/lib/seo/seo";
import { SITE_URL } from "@/lib/site/site";
import { r2PublicUrl } from "@/lib/media/r2-url";

export type PageWithSeo = Prisma.PageGetPayload<{ include: { seo: true } }>;

export const PUBLIC_PAGE_WHERE = { status: "PUBLISHED" } as const;

export const PAGE_INCLUDE = { seo: true } as const;

export interface PageData {
  id: number;
  slug: string;
  title: string;
  coverImage: string | null;
  coverImageAlt: string | null;
  seo: PageWithSeo["seo"];
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface PageWithContent extends PageData {
  content: string;
}

function toPageData(page: PageWithSeo): PageData {
  return normalizePersianValue({
    id: page.id,
    slug: page.slug,
    title: page.title,
    coverImage: page.coverImage,
    coverImageAlt: page.coverImageAlt,
    seo: page.seo,
    publishedAt: page.publishedAt,
    createdAt: page.createdAt,
    updatedAt: page.updatedAt,
  });
}

export const getPublishedPageBySlug = cachedPublicData(
  "published-page-by-slug-v1",
  async (slug: string): Promise<PageWithContent | null> => {
    const page = await prisma.page.findUnique({
      where: { slug },
      include: PAGE_INCLUDE,
    });
    if (!page || page.status !== "PUBLISHED") return null;
    return { ...toPageData(page), content: parsePostHtml(page.content) };
  },
  { tags: [CACHE_TAGS.pages, CACHE_TAGS.menus, CACHE_TAGS.sitemap] },
);

export const getPageBySlugForAdmin = cache(async (slug: string): Promise<(PageWithContent & { status: PostPublishStatus }) | null> => {
  try {
    const page = await prisma.page.findUnique({
      where: { slug },
      include: PAGE_INCLUDE,
    });
    if (!page) return null;
    return { ...toPageData(page), status: page.status, content: parsePostHtml(page.content) };
  } catch {
    return null;
  }
});

const EXCERPT_LENGTH = 160;

export function pageMetaDescriptionFallback(content: string): string | null {
  const text = content
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length === 0) return null;
  return text.length > EXCERPT_LENGTH ? `${text.slice(0, EXCERPT_LENGTH).trimEnd()}…` : text;
}

export interface PageSitemapEntry {
  slug: string;
  updatedAt: Date;
  image?: string;
}

export const getPageSitemapEntries = cachedPublicData(
  "page-sitemap-entries-v1",
  async ({ skip, take }: { skip: number; take: number }): Promise<PageSitemapEntry[]> => {
    const pages = await prisma.page.findMany({
        where: PUBLIC_PAGE_WHERE,
        orderBy: { id: "asc" },
        select: { slug: true, updatedAt: true, coverImage: true, seo: { select: { canonical: true, robotsTags: true } } },
        skip,
        take,
      });
      return pages
        .filter((page) => {
          if (parseRobotsTags(page.seo?.robotsTags)?.index === false) return false;
          const canonical = page.seo?.canonical?.trim();
          if (!canonical) return true;
          const canonicalPath = canonical.startsWith(SITE_URL) ? canonical.slice(SITE_URL.length) || "/" : canonical;
          return canonicalPath === `/${page.slug}`;
        })
        .map((page) => ({ slug: page.slug, updatedAt: page.updatedAt, image: page.coverImage ? r2PublicUrl(page.coverImage) || undefined : undefined }))
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  },
  { tags: [CACHE_TAGS.pages, CACHE_TAGS.sitemap], fallback: [] },
);

export const getPublishedPageSlugs = cachedPublicData(
  "published-page-slugs-v1",
  async (): Promise<string[]> => {
    const pages = await prisma.page.findMany({
      where: PUBLIC_PAGE_WHERE,
      orderBy: { id: "asc" },
      select: { slug: true },
    });
    return pages.map((page) => page.slug);
  },
  { tags: [CACHE_TAGS.pages, CACHE_TAGS.sitemap], fallback: [] },
);
