import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Folder } from "lucide-react";

import { TaxonomyArchive } from "@/components/blog/taxonomy-archive";
import { JsonLd } from "@/components/shared/json-ld";
import { BLOG_INDEX_LABELS, BLOG_PAGINATION } from "@/data/blog/index-page";
import { CATEGORY_PAGE_LABELS } from "@/data/blog/category-page";
import { archiveJsonLd, breadcrumbJsonLd } from "@/lib/blog/structured-data";
import {
  buildArchiveHref,
  getCategories,
  getCategoryTree,
  getPaginatedPostsByCategory,
  normalizeBlogQuery,
  resolveArchivePage,
  resolveCategoryPath,
} from "@/lib/blog";
import type { PublicCategoryNode } from "@/lib/blog/categories";
import { buildPageMetadata } from "@/lib/seo/seo";
import { resolveSeo } from "@/lib/seo/seo-resolve";
import { htmlToPlainText } from "@/lib/blog/post-content";
import { categoryHref } from "@/lib/routes";
import { getSiteSettings } from "@/lib/site/site-settings";
import { toFaDigits } from "@/lib/utils";

export const revalidate = 3600;

interface CategoryPageProps {
  params: Promise<{ path: string[] }>;
  searchParams: Promise<{ page?: string; q?: string }>;
}

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((category: { path: string }) => ({ path: category.path.split("/") }));
}

function decodeSegments(segments: string[]): string[] {
  return segments.map((segment) => {
    try {
      return decodeURIComponent(segment);
    } catch {
      return segment;
    }
  });
}

function findCategoryNode(
  nodes: PublicCategoryNode[],
  path: string,
): PublicCategoryNode | null {
  for (const node of nodes) {
    if (node.path === path) return node;
    const found = findCategoryNode(node.children, path);
    if (found) return found;
  }
  return null;
}

export async function generateMetadata({
  params,
  searchParams,
}: CategoryPageProps): Promise<Metadata> {
  const [{ path }, { page, q }] = await Promise.all([params, searchParams]);
  const resolved = await resolveCategoryPath(decodeSegments(path));

  if (resolved.status !== "found") return { title: "دسته بندی یافت نشد" };
  const { category } = resolved;
  const query = normalizeBlogQuery(q);
  const requestedPage = resolveArchivePage(page);
  const basePath = categoryHref(category.path);
  const { totalCount } = await getPaginatedPostsByCategory(
    { id: category.id, path: category.path },
    { page: requestedPage, perPage: BLOG_PAGINATION.postsPerPage, query },
  );
  const totalPages = Math.max(1, Math.ceil(totalCount / BLOG_PAGINATION.postsPerPage));
  const currentPage = Math.min(requestedPage, totalPages);

  const plainDescription = category.description
    ? htmlToPlainText(category.description)
    : null;

  const seo = resolveSeo(category.seo, {
    title: query
      ? `${BLOG_INDEX_LABELS.searchResultsPrefix} «${query}» در ${category.name}`
      : currentPage > 1
        ? `${category.name} · صفحه ${toFaDigits(currentPage)}`
        : category.name,
    description: plainDescription,
    defaultDescription: `مقاله های دسته بندی «${category.name}» در مجله تک یار.`,
    canonicalPath: basePath,
  });

  const paginatedPath = buildArchiveHref(basePath, { page: currentPage });

  return {
    ...(await buildPageMetadata({
      ...seo,
      ...(currentPage > 1 && !query && !category.seo?.canonical?.trim()
        ? { canonical: paginatedPath }
        : {}),
      path: paginatedPath,
      imageUrl: category.image,
      imageAlt: category.imageAlt ?? category.name,
    })),
    ...(query ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const [{ path }, { page, q }] = await Promise.all([params, searchParams]);
  const resolved = await resolveCategoryPath(decodeSegments(path));

  if (resolved.status === "missing") notFound();
  if (resolved.status === "redirect") {
    permanentRedirect(
      buildArchiveHref(categoryHref(resolved.category.path), {
        query: normalizeBlogQuery(q),
        page: resolveArchivePage(page),
      }),
    );
  }

  const { category, ancestors } = resolved;
  const basePath = categoryHref(category.path);
  const query = normalizeBlogQuery(q);
  const requestedPage = resolveArchivePage(page);
  const [firstFetch, categoryTree, settings] = await Promise.all([
    getPaginatedPostsByCategory(
      { id: category.id, path: category.path },
      { page: requestedPage, perPage: BLOG_PAGINATION.postsPerPage, query },
    ),
    getCategoryTree(),
    getSiteSettings(),
  ]);
  const totalPages = Math.max(
    1,
    Math.ceil(firstFetch.totalCount / BLOG_PAGINATION.postsPerPage),
  );
  const currentPage = Math.min(requestedPage, totalPages);
  const { posts: visiblePosts } =
    currentPage === requestedPage
      ? firstFetch
      : await getPaginatedPostsByCategory(
          { id: category.id, path: category.path },
          { page: currentPage, perPage: BLOG_PAGINATION.postsPerPage, query },
        );
  const totalCount = firstFetch.totalCount;
  const breadcrumbs = [
    { name: "خانه", path: "/" },
    { name: "مجله تک یار", path: "/blog" },
    ...ancestors.map((ancestor) => ({
      name: ancestor.name,
      path: categoryHref(ancestor.path),
    })),
    { name: category.name, path: basePath },
  ];
  const children = findCategoryNode(categoryTree, category.path)?.children ?? [];
  const chips = categoryTree
    .filter((node) => node.postCount > 0 || node.path === category.path)
    .map((node) => ({
      name: node.name,
      path: buildArchiveHref(categoryHref(node.path), { query }),
    }));
  const plainDescription = category.description
    ? htmlToPlainText(category.description)
    : null;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <JsonLd
        data={archiveJsonLd({
          name: category.name,
          path: buildArchiveHref(basePath, { page: currentPage }),
          description: plainDescription,
          imageUrl: category.image,
          posts: visiblePosts,
          totalCount,
        })}
      />
      <TaxonomyArchive
        eyebrow={CATEGORY_PAGE_LABELS.eyebrow}
        title={category.name}
        titlePrefix={CATEGORY_PAGE_LABELS.headingPrefix}
        description={category.description}
        fallbackDescription={CATEGORY_PAGE_LABELS.fallbackDescription}
        imageUrl={category.image}
        imageAlt={category.imageAlt}
        placeholderIcon={Folder}
        posts={visiblePosts}
        totalCount={totalCount}
        breadcrumbs={breadcrumbs}
        basePath={basePath}
        query={query}
        searchPlaceholder={CATEGORY_PAGE_LABELS.searchPlaceholder}
        emptyTitle={CATEGORY_PAGE_LABELS.emptyTitle}
        emptyState={CATEGORY_PAGE_LABELS.emptyState}
        pagination={{
          currentPage,
          totalPages,
          hrefFor: (targetPage) =>
            buildArchiveHref(basePath, { query, page: targetPage }),
        }}
        chips={chips}
        chipsLabel={CATEGORY_PAGE_LABELS.chipsNav}
        chipActivePath={basePath}
        allChip={{
          name: CATEGORY_PAGE_LABELS.allPostsChip,
          path: buildArchiveHref("/blog", { query }),
        }}
        subcategories={children}
        subcategoriesEyebrow={CATEGORY_PAGE_LABELS.subcategoriesEyebrow}
        subcategoriesTitle={CATEGORY_PAGE_LABELS.subcategoriesTitle}
        appDownloadUrl={settings.appDownloadUrl}
      />
    </>
  );
}
