import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { ArchiveChips } from "@/components/blog/archive-chips";
import { BlogIndexSkeleton } from "@/components/blog/loading-skeletons";
import { BlogPagination } from "@/components/blog/pagination";
import { PaginationScrollTop } from "@/components/blog/pagination-scroll-top";
import { PostGrid } from "@/components/blog/post-grid";
import {
  ReferenceCta,
  ReferenceHero,
  ReferenceSectionHead,
} from "@/components/reference/reference-ui";
import {
  BLOG_INDEX_INTRO,
  BLOG_INDEX_LABELS,
  BLOG_PAGINATION,
} from "@/data/blog/index-page";
import { BLOG_APP_CTA } from "@/data/blog/post-config";
import {
  flattenPublicCategoryTree,
  getBlogPostsCount,
  getCategoryTree,
  getPaginatedBlogPosts,
  getPaginatedPostsByCategory,
} from "@/lib/blog";
import { categoryHref } from "@/lib/routes";
import { getSiteSettings } from "@/lib/site/site-settings";
import { toFaDigits } from "@/lib/utils";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "مجله تک یار",
  description:
    "مقاله‌های آموزشی تکواندو در مجله تک یار؛ فن، پومسه، آمادگی جسمانی و مسابقه.",
};

interface BlogPageProps {
  searchParams: Promise<{ category?: string; page?: string }>;
}

function resolvePage(value?: string): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

function buildPageHref(activeCategory: string | null, page: number): string {
  const params = new URLSearchParams();
  if (activeCategory) params.set("category", activeCategory);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/blog?${query}` : "/blog";
}

export default function BlogPage({ searchParams }: BlogPageProps) {
  return (
    <Suspense fallback={<BlogIndexSkeleton />}>
      <BlogIndex searchParams={searchParams} />
    </Suspense>
  );
}

async function BlogIndex({ searchParams }: BlogPageProps) {
  const { category, page } = await searchParams;
  const requestedPage = resolvePage(page);

  const [categoryTree, totalArticles, settings] = await Promise.all([
    getCategoryTree(),
    getBlogPostsCount(null),
    getSiteSettings(),
  ]);
  const allCategories = flattenPublicCategoryTree(categoryTree).map(({ item }) => item);
  const activeCategory = category
    ? (allCategories.find((item) => item.name === category) ?? null)
    : null;

  const fetchPage = (targetPage: number) =>
    activeCategory
      ? getPaginatedPostsByCategory(
          { id: activeCategory.id, path: activeCategory.path },
          { page: targetPage, perPage: BLOG_PAGINATION.postsPerPage },
        )
      : getPaginatedBlogPosts({
          category: null,
          page: targetPage,
          perPage: BLOG_PAGINATION.postsPerPage,
        });

  const firstFetch = await fetchPage(requestedPage);
  const totalCount = firstFetch.totalCount;
  const totalPages = Math.max(1, Math.ceil(totalCount / BLOG_PAGINATION.postsPerPage));
  const currentPage = Math.min(requestedPage, totalPages);
  const { posts: visiblePosts } =
    currentPage === requestedPage ? firstFetch : await fetchPage(currentPage);

  const chips = [
    {
      name: BLOG_INDEX_LABELS.allCategories,
      path: "/blog",
      active: !activeCategory,
    },
    ...categoryTree.map((node) => ({
      name: node.name,
      path: categoryHref(node.path),
      active: activeCategory?.id === node.id,
    })),
  ];

  return (
    <div id="archive-top" className="wrap ref-page scroll-mt-24">
      <PaginationScrollTop targetId="archive-top" />

      <ReferenceHero
        eyebrow={BLOG_INDEX_INTRO.eyebrow}
        title={BLOG_INDEX_INTRO.title}
        description={BLOG_INDEX_INTRO.description}
        korean="태권도"
        crumbs={[{ name: "خانه", path: "/" }, { name: BLOG_INDEX_INTRO.title }]}
        stats={[
          ...(totalArticles > 0
            ? [{ value: toFaDigits(totalArticles), label: BLOG_INDEX_LABELS.articlesStat }]
            : []),
          ...(allCategories.length > 0
            ? [
                {
                  value: toFaDigits(allCategories.length),
                  label: BLOG_INDEX_LABELS.categoriesStat,
                },
              ]
            : []),
        ]}
      >
        <div className="ref-actions">
          <Link href="#articles" className="btn btn-red">
            {BLOG_INDEX_LABELS.browseAction}
          </Link>
          <Link href="/techniques" className="btn border border-white/40 text-white hover:bg-white/10">
            {BLOG_INDEX_LABELS.techniquesAction}
          </Link>
        </div>
      </ReferenceHero>

      <div id="articles" className="scroll-mt-24">
        <ReferenceSectionHead
          title={activeCategory ? activeCategory.name : BLOG_INDEX_LABELS.latestTitle}
          action={
            activeCategory ? (
              <Link href="/blog" className="ref-tag">
                {BLOG_INDEX_LABELS.clearFilter}
              </Link>
            ) : undefined
          }
        />

        <div className="ref-toolbar">
          <ArchiveChips label={BLOG_INDEX_LABELS.filterNav} chips={chips} />
          <p className="ref-meta">
            {toFaDigits(totalCount)} {BLOG_INDEX_LABELS.resultsSuffix}
            {totalPages > 1 ? (
              <>
                {" · "}
                {BLOG_INDEX_LABELS.pageLabel} {toFaDigits(currentPage)}{" "}
                {BLOG_INDEX_LABELS.pageOfLabel} {toFaDigits(totalPages)}
              </>
            ) : null}
          </p>
        </div>

        <PostGrid posts={visiblePosts} />

        <BlogPagination
          currentPage={currentPage}
          totalPages={totalPages}
          hrefFor={(targetPage) => buildPageHref(activeCategory?.name ?? null, targetPage)}
        />
      </div>

      <ReferenceCta
        title={BLOG_APP_CTA.title}
        description={BLOG_APP_CTA.description}
        actionLabel={BLOG_APP_CTA.actionLabel}
        actionHref={settings.appDownloadUrl ?? BLOG_APP_CTA.fallbackHref}
      />
    </div>
  );
}
