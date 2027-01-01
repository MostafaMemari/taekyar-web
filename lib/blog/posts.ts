import { cache } from "react";

import { CACHE_TAGS, cachedPublicData } from "@/lib/cache/server-cache";
import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import type { BlogCategoryName } from "@/data/blog/categories";
import type { PostPublishStatus } from "@/lib/admin/types";
import { blogSearchWhere } from "@/lib/blog/archive";
import { parsePostHtml } from "@/lib/blog/post-content";
import { rankRelatedPosts } from "@/lib/blog/related";
import { POST_INCLUDE, toPostRows, toBlogPost } from "./types";
import type { BlogPost, PostWithContent } from "./types";

const POST_CACHE_TAGS = [CACHE_TAGS.blog, CACHE_TAGS.posts, CACHE_TAGS.categories, CACHE_TAGS.tags, CACHE_TAGS.faqs, CACHE_TAGS.search, CACHE_TAGS.sitemap];

export const PUBLIC_POST_WHERE = { status: "PUBLISHED", deletedAt: null } as const;

const POST_ORDER: Prisma.PostOrderByWithRelationInput[] = [
  { createdAt: "desc" },
  { id: "desc" },
];

export interface PaginatedPosts {
  posts: BlogPost[];
  totalCount: number;
}

interface ArchivePaginationInput {
  page: number;
  perPage: number;
  query?: string;
}

async function paginatePosts(
  where: Prisma.PostWhereInput,
  { page, perPage }: { page: number; perPage: number },
): Promise<PaginatedPosts> {
  const [totalCount, posts] = await Promise.all([
    prisma.post.count({ where }),
    prisma.post.findMany({
      where,
      orderBy: POST_ORDER,
      include: POST_INCLUDE,
      skip: (page - 1) * perPage,
      take: perPage,
    }),
  ]);
  return { posts: toPostRows(posts), totalCount };
}

function withSearch(
  where: Prisma.PostWhereInput,
  query?: string,
): Prisma.PostWhereInput {
  const search = query ? blogSearchWhere(query) : undefined;
  return search ? { AND: [where, search] } : where;
}

export const getBlogPosts = cachedPublicData(
  "blog-posts-v2",
  async (): Promise<BlogPost[]> => {
    const posts = await prisma.post.findMany({
      where: PUBLIC_POST_WHERE,
      orderBy: POST_ORDER,
      include: POST_INCLUDE,
    });
    return toPostRows(posts);
  },
  { tags: POST_CACHE_TAGS, fallback: [] },
);

export const getLatestBlogPosts = cachedPublicData(
  "latest-blog-posts-v2",
  async (limit: number): Promise<BlogPost[] | null> => {
    const posts = await prisma.post.findMany({
      where: PUBLIC_POST_WHERE,
      orderBy: POST_ORDER,
      include: POST_INCLUDE,
      take: limit,
    });
    return toPostRows(posts);
  },
  { tags: POST_CACHE_TAGS, fallback: null },
);

export const getBlogPostsCount = cachedPublicData(
  "blog-posts-count-v2",
  async (category: BlogCategoryName | null): Promise<number> => {
    const where = category
      ? { ...PUBLIC_POST_WHERE, categories: { some: { name: category } } }
      : PUBLIC_POST_WHERE;
    return prisma.post.count({ where });
  },
  { tags: POST_CACHE_TAGS, fallback: 0 },
);

export const getFeaturedBlogPost = cachedPublicData(
  "featured-blog-post-v2",
  async (): Promise<BlogPost | null> => {
    const post = await prisma.post.findFirst({
      where: PUBLIC_POST_WHERE,
      orderBy: POST_ORDER,
      include: POST_INCLUDE,
    });
    return post ? toBlogPost(post) : null;
  },
  { tags: POST_CACHE_TAGS, fallback: null },
);

export const getPaginatedBlogPosts = cachedPublicData(
  "paginated-blog-posts-v2",
  async ({
    category,
    page,
    perPage,
    query,
    excludeId,
  }: {
    category: BlogCategoryName | null;
    page: number;
    perPage: number;
    query?: string;
    excludeId?: number;
  }): Promise<PaginatedPosts> => {
    const where = withSearch(
      {
        ...PUBLIC_POST_WHERE,
        ...(category ? { categories: { some: { name: category } } } : {}),
        ...(excludeId ? { id: { not: excludeId } } : {}),
      },
      query,
    );
    return paginatePosts(where, { page, perPage });
  },
  { tags: POST_CACHE_TAGS },
);

export const getPostBySlug = cachedPublicData(
  "blog-post-by-slug-v2",
  async (slug: string): Promise<PostWithContent | null> => {
    const post = await prisma.post.findUnique({
      where: { slug },
      include: POST_INCLUDE,
    });
    if (!post || post.status !== "PUBLISHED" || post.deletedAt) return null;
    const blogPost = toBlogPost(post);
    return { ...blogPost, content: parsePostHtml(post.content) };
  },
  { tags: POST_CACHE_TAGS },
);

export const getPostBySlugForAdmin = cache(
  async (
    slug: string,
  ): Promise<(PostWithContent & { status: PostPublishStatus }) | null> => {
    try {
      const post = await prisma.post.findUnique({
        where: { slug },
        include: POST_INCLUDE,
      });
      if (!post || post.deletedAt) return null;
      const blogPost = toBlogPost(post);
      return { ...blogPost, status: post.status, content: parsePostHtml(post.content) };
    } catch {
      return null;
    }
  },
);

async function getDescendantCategoryIds(path: string): Promise<number[]> {
  const descendants = await prisma.category.findMany({
    where: { path: { startsWith: `${path}/` } },
    select: { id: true },
  });
  return descendants.map((descendant: { id: number }) => descendant.id);
}

export const getPostsByCategory = cachedPublicData(
  "blog-posts-by-category-v2",
  async (category: { id: number; path: string }): Promise<BlogPost[]> => {
    const categoryIds = [category.id, ...(await getDescendantCategoryIds(category.path))];
    const posts = await prisma.post.findMany({
      where: {
        ...PUBLIC_POST_WHERE,
        categories: { some: { id: { in: categoryIds } } },
      },
      orderBy: POST_ORDER,
      include: POST_INCLUDE,
    });
    return toPostRows(posts);
  },
  { tags: POST_CACHE_TAGS, fallback: [] },
);

export const getPostsByTag = cachedPublicData(
  "blog-posts-by-tag-v2",
  async (tagId: number): Promise<BlogPost[]> => {
    const posts = await prisma.post.findMany({
      where: { ...PUBLIC_POST_WHERE, tags: { some: { id: tagId } } },
      orderBy: POST_ORDER,
      include: POST_INCLUDE,
    });
    return toPostRows(posts);
  },
  { tags: POST_CACHE_TAGS, fallback: [] },
);

export const getPaginatedPostsByCategory = cachedPublicData(
  "paginated-posts-by-category-v2",
  async (
    category: { id: number; path: string },
    { page, perPage, query }: ArchivePaginationInput,
  ): Promise<PaginatedPosts> => {
    const categoryIds = [category.id, ...(await getDescendantCategoryIds(category.path))];
    const where = withSearch(
      {
        ...PUBLIC_POST_WHERE,
        categories: { some: { id: { in: categoryIds } } },
      },
      query,
    );
    return paginatePosts(where, { page, perPage });
  },
  { tags: POST_CACHE_TAGS },
);

export const getPaginatedPostsByTag = cachedPublicData(
  "paginated-posts-by-tag-v2",
  async (
    tagId: number,
    { page, perPage, query }: ArchivePaginationInput,
  ): Promise<PaginatedPosts> => {
    const where = withSearch(
      { ...PUBLIC_POST_WHERE, tags: { some: { id: tagId } } },
      query,
    );
    return paginatePosts(where, { page, perPage });
  },
  { tags: POST_CACHE_TAGS },
);

export const getRelatedBlogPosts = cachedPublicData(
  "related-blog-posts-v2",
  async (post: BlogPost, count: number): Promise<BlogPost[]> => {
      const categoryIds = post.categories.map((category) => category.id);
      const tagIds = post.tags.map((tag) => tag.id);
      const relationFilters: Prisma.PostWhereInput[] = [
        ...(categoryIds.length > 0
          ? [{ categories: { some: { id: { in: categoryIds } } } }]
          : []),
        ...(tagIds.length > 0 ? [{ tags: { some: { id: { in: tagIds } } } }] : []),
      ];

      const candidates =
        relationFilters.length > 0
          ? toPostRows(
              await prisma.post.findMany({
                where: {
                  ...PUBLIC_POST_WHERE,
                  id: { not: post.id },
                  OR: relationFilters,
                },
                orderBy: POST_ORDER,
                include: POST_INCLUDE,
                take: 30,
              }),
            )
          : [];

      const ranked = rankRelatedPosts(post, candidates, count);
      if (ranked.length >= count) return ranked;

      const chosenIds = new Set([post.id, ...ranked.map((item) => item.id)]);
      const fillers = toPostRows(
        await prisma.post.findMany({
          where: { ...PUBLIC_POST_WHERE, id: { notIn: [...chosenIds] } },
          orderBy: POST_ORDER,
          include: POST_INCLUDE,
          take: count - ranked.length,
        }),
      );
      return [...ranked, ...fillers];
  },
  { tags: POST_CACHE_TAGS, fallback: [] },
);
