import { CACHE_TAGS, cachedPublicData } from "@/lib/cache/server-cache";
import type { Category, Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import { normalizePersianText, normalizePersianValue } from "@/lib/text/normalize";

export type CategoryWithSeo = Prisma.CategoryGetPayload<{ include: { seo: true } }>;

export const getCategories = cachedPublicData(
  "blog-categories-v2",
  async () =>
    normalizePersianValue(
      await prisma.category.findMany({
        orderBy: { name: "asc" },
        include: { _count: { select: { posts: true } } },
      }),
    ),
  { tags: [CACHE_TAGS.blog, CACHE_TAGS.categories, CACHE_TAGS.posts, CACHE_TAGS.menus, CACHE_TAGS.sitemap], fallback: [] },
);

export interface PublicCategoryNode {
  id: number;
  name: string;
  slug: string;
  path: string;
  image: string | null;
  postCount: number;
  children: PublicCategoryNode[];
}

export const getCategoryTree = cachedPublicData(
  "blog-category-tree-v2",
  async (): Promise<PublicCategoryNode[]> => {
    const [rows, publishedPosts] = await Promise.all([
      prisma.category.findMany({ orderBy: { name: "asc" } }),
      prisma.post.findMany({
        where: { status: "PUBLISHED", deletedAt: null },
        select: { id: true, categories: { select: { id: true } } },
      }),
    ]);

    const directPostIds = new Map<number, Set<number>>(
      rows.map((row: { id: number }) => [row.id, new Set<number>()]),
    );
    for (const post of publishedPosts) {
      for (const category of post.categories) {
        directPostIds.get(category.id)?.add(post.id);
      }
    }

    const childrenByParent = new Map<number, number[]>();
    for (const row of rows) {
      if (row.parentId === null) continue;
      const siblings = childrenByParent.get(row.parentId) ?? [];
      siblings.push(row.id);
      childrenByParent.set(row.parentId, siblings);
    }

    const subtreePostIds = new Map<number, Set<number>>();
    const collectSubtree = (id: number, seen: Set<number>): Set<number> => {
      const cached = subtreePostIds.get(id);
      if (cached) return cached;
      if (seen.has(id)) return new Set();
      seen.add(id);
      const result = new Set(directPostIds.get(id) ?? []);
      for (const childId of childrenByParent.get(id) ?? []) {
        for (const postId of collectSubtree(childId, seen)) result.add(postId);
      }
      seen.delete(id);
      subtreePostIds.set(id, result);
      return result;
    };

    const nodeById = new Map<number, PublicCategoryNode>();
    for (const row of rows) {
      nodeById.set(row.id, {
        id: row.id,
        name: normalizePersianText(row.name),
        slug: row.slug,
        path: row.path,
        image: row.image,
        postCount: collectSubtree(row.id, new Set()).size,
        children: [],
      });
    }

    const roots: PublicCategoryNode[] = [];
    for (const row of rows) {
      const node = nodeById.get(row.id);
      if (!node) continue;
      const parent = row.parentId !== null ? nodeById.get(row.parentId) : undefined;
      if (parent) {
        parent.children.push(node);
      } else {
        roots.push(node);
      }
    }

    const sortRecursively = (list: PublicCategoryNode[]) => {
      list.sort((a, b) => a.name.localeCompare(b.name, "fa"));
      for (const node of list) sortRecursively(node.children);
    };
    sortRecursively(roots);

    return roots;
  },
  { tags: [CACHE_TAGS.blog, CACHE_TAGS.categories, CACHE_TAGS.posts, CACHE_TAGS.menus, CACHE_TAGS.sitemap], fallback: [] },
);

export function flattenPublicCategoryTree(
  nodes: PublicCategoryNode[],
): Array<{ item: PublicCategoryNode; depth: number }> {
  const result: Array<{ item: PublicCategoryNode; depth: number }> = [];
  const visit = (list: PublicCategoryNode[], depth: number) => {
    for (const node of list) {
      result.push({ item: node, depth });
      visit(node.children, depth + 1);
    }
  };
  visit(nodes, 0);
  return result;
}

interface HierarchicalRow {
  id: number;
  name: string;
  parentId: number | null;
}

export interface CategoryTreeNode<T> {
  item: T;
  children: CategoryTreeNode<T>[];
}

export function buildCategoryTree<T extends HierarchicalRow>(rows: T[]): CategoryTreeNode<T>[] {
  const nodes = new Map<number, CategoryTreeNode<T>>();
  for (const row of rows) nodes.set(row.id, { item: row, children: [] });

  const roots: CategoryTreeNode<T>[] = [];
  for (const node of nodes.values()) {
    const parent =
      node.item.parentId !== null ? nodes.get(node.item.parentId) : undefined;
    if (parent) {
      parent.children.push(node);
    } else {
      roots.push(node);
    }
  }

  const sortRecursively = (list: CategoryTreeNode<T>[]) => {
    list.sort((a, b) => a.item.name.localeCompare(b.item.name, "fa"));
    for (const node of list) sortRecursively(node.children);
  };
  sortRecursively(roots);

  return roots;
}

export function flattenCategoryTree<T>(
  nodes: CategoryTreeNode<T>[],
): Array<{ item: T; depth: number }> {
  const result: Array<{ item: T; depth: number }> = [];
  const visit = (list: CategoryTreeNode<T>[], depth: number) => {
    for (const node of list) {
      result.push({ item: node.item, depth });
      visit(node.children, depth + 1);
    }
  };
  visit(nodes, 0);
  return result;
}

export function filterCategoryRowsWithAncestors<T extends HierarchicalRow & { slug: string }>(
  rows: T[],
  query: string,
): T[] {
  const normalized = query.trim();
  if (!normalized) return rows;

  const rowsById = new Map(rows.map((row) => [row.id, row]));
  const keep = new Set<number>();

  for (const row of rows) {
    if (row.name.includes(normalized) || row.slug.includes(normalized.toLowerCase())) {
      let current: T | undefined = row;
      while (current && !keep.has(current.id)) {
        keep.add(current.id);
        current = current.parentId !== null ? rowsById.get(current.parentId) : undefined;
      }
    }
  }

  return rows.filter((row) => keep.has(row.id));
}

export function toCategorySelectOptions(
  rows: Array<{ id: number; name: string; parentId: number | null }>,
): Array<{ id: number; name: string; depth: number }> {
  return flattenCategoryTree(buildCategoryTree(rows)).map(({ item, depth }) => ({
    id: item.id,
    name: item.name,
    depth,
  }));
}

export const getCategoryAncestorsByPath = cachedPublicData(
  "blog-category-ancestors-v2",
  async (path: string): Promise<Category[]> => {
    const segments = path.split("/");
    if (segments.length < 2) return [];
    const prefixes = segments
      .slice(0, -1)
      .map((_, index) => segments.slice(0, index + 1).join("/"));
    return normalizePersianValue(
      await prisma.category.findMany({
        where: { path: { in: prefixes } },
        orderBy: { path: "asc" },
      }),
    );
  },
  { tags: [CACHE_TAGS.blog, CACHE_TAGS.categories], fallback: [] },
);

export type ResolvedCategoryPath =
  | { status: "found"; category: CategoryWithSeo; ancestors: Category[] }
  | { status: "redirect"; category: CategoryWithSeo }
  | { status: "missing" };

export const resolveCategoryPath = cachedPublicData(
  "blog-category-path-v2",
  async (segments: string[]): Promise<ResolvedCategoryPath> => {
  const path = segments.filter(Boolean).join("/");
  if (!path) return { status: "missing" };

  const category = await prisma.category.findUnique({ where: { path }, include: { seo: true } });
    if (category) {
      const ancestors = await getCategoryAncestorsByPath(category.path);
      return { status: "found", category: normalizePersianValue(category), ancestors };
    }

    const bySlug = await prisma.category.findUnique({
      where: { slug: segments[segments.length - 1] },
      include: { seo: true },
    });
    if (bySlug) return { status: "redirect", category: normalizePersianValue(bySlug) };

    return { status: "missing" };
  },
  { tags: [CACHE_TAGS.blog, CACHE_TAGS.categories, CACHE_TAGS.menus, CACHE_TAGS.sitemap] },
);
