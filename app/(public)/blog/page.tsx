import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { ArchiveChips } from "@/components/blog/archive-chips";
import { BlogSearch } from "@/components/blog/blog-search";
import { CategoryCards } from "@/components/blog/category-cards";
import { BlogHeroAside } from "@/components/blog/blog-hero-aside";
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
  BLOG_CATEGORIES_SECTION,
  BLOG_INDEX_INTRO,
  BLOG_INDEX_LABELS,
  BLOG_PAGINATION,
  BLOG_SEARCH,
} from "@/data/blog/index-page";
import { BLOG_APP_CTA } from "@/data/blog/post-config";
import {
  buildArchiveHref,
  flattenPublicCategoryTree,
  getBlogPostsCount,
  getCategoryTree,
  getFeaturedBlogPost,
  getPaginatedBlogPosts,
  getPaginatedPostsByCategory,
  normalizeBlogQuery,
  resolveArchivePage,
} from "@/lib/blog";
import type { PublicCategoryNode } from "@/lib/blog/categories";
import { categoryHref } from "@/lib/routes";
import { getSiteSettings } from "@/lib/site/site-settings";
import { buildPageMetadata } from "@/lib/seo/seo";
import { JsonLd } from "@/components/shared/json-ld";
import { archiveJsonLd, breadcrumbJsonLd } from "@/lib/blog/structured-data";
import { toFaDigits } from "@/lib/utils";

export const revalidate = 3600;

interface BlogPageProps {
  searchParams: Promise<{ category?: string; page?: string; q?: string }>;
}

function findActiveCategory(
  categories: PublicCategoryNode[],
  value: string | undefined,
): PublicCategoryNode | null {
  if (!value) return null;
  return (
    categories.find((category) => category.path === value || category.slug === value) ??
    categories.find((category) => category.name === value) ??
    null
  );
}

export async function generateMetadata({ searchParams }: BlogPageProps): Promise<Metadata> {
  const { category, page, q } = await searchParams;
  const query = normalizeBlogQuery(q);
  const requestedPage = resolveArchivePage(page);
  const categoryTree = await getCategoryTree();
  const activeCategory = findActiveCategory(
    flattenPublicCategoryTree(categoryTree).map(({ item }) => item),
    category,
  );

  const baseTitle = query
    ? `${BLOG_INDEX_LABELS.searchResultsPrefix} «${query}» در ${BLOG_INDEX_INTRO.title}`
    : activeCategory
      ? `${activeCategory.name} در ${BLOG_INDEX_INTRO.title}`
      : BLOG_INDEX_INTRO.title;
  const title =
    requestedPage > 1
      ? `${baseTitle} · ${BLOG_INDEX_LABELS.pageLabel} ${toFaDigits(requestedPage)}`
      : baseTitle;

  const canonicalPath = !query && activeCategory
    ? categoryHref(activeCategory.path)
    : requestedPage > 1 && !query
      ? `/blog?page=${requestedPage}`
      : "/blog";
  return buildPageMetadata({
    title,
    description: "مقاله های آموزشی تکواندو در مجله تک یار؛ فن، فرم، پومسه، آمادگی جسمانی و مسابقه.",
    keywords: "مجله تکواندو, مقاله تکواندو, آموزش تکواندو, فرم تکواندو, پومسه کوریو, کیوروگی",
    canonical: canonicalPath,
    robots: query || activeCategory ? { index: false, follow: true } : null,
    path: canonicalPath,
  });
}

export default function BlogPage({ searchParams }: BlogPageProps) {
  return (
    <Suspense fallback={<BlogIndexSkeleton />}>
      <BlogIndex searchParams={searchParams} />
    </Suspense>
  );
}

async function BlogIndex({ searchParams }: BlogPageProps) {
  const { category, page, q } = await searchParams;
  const query = normalizeBlogQuery(q);
  const requestedPage = resolveArchivePage(page);

  const [categoryTree, totalArticles, settings] = await Promise.all([
    getCategoryTree(),
    getBlogPostsCount(null),
    getSiteSettings(),
  ]);
  const allCategories = flattenPublicCategoryTree(categoryTree).map(({ item }) => item);
  const activeCategory = findActiveCategory(allCategories, category);
  const isDefaultView = !query && !activeCategory;

  const featuredPost = isDefaultView ? await getFeaturedBlogPost() : null;

  const fetchPage = (targetPage: number) =>
    activeCategory
      ? getPaginatedPostsByCategory(
          { id: activeCategory.id, path: activeCategory.path },
          { page: targetPage, perPage: BLOG_PAGINATION.postsPerPage, query },
        )
      : getPaginatedBlogPosts({
          category: null,
          page: targetPage,
          perPage: BLOG_PAGINATION.postsPerPage,
          query,
          excludeId: featuredPost?.id,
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
      path: buildArchiveHref("/blog", { query }),
      active: !activeCategory,
    },
    ...categoryTree
      .filter((node) => node.postCount > 0 || node.id === activeCategory?.id)
      .map((node) => ({
        name: node.name,
        path: buildArchiveHref("/blog", { query, category: node.path }),
        active: activeCategory?.id === node.id,
      })),
  ];

  const sectionEyebrow = query
    ? BLOG_INDEX_LABELS.searchEyebrow
    : activeCategory
      ? BLOG_INDEX_LABELS.categoryEyebrow
      : BLOG_INDEX_LABELS.latestEyebrow;
  const sectionTitle = query
    ? `${BLOG_INDEX_LABELS.searchResultsPrefix} «${query}»`
    : activeCategory
      ? activeCategory.name
      : BLOG_INDEX_LABELS.latestTitle;

  const showFeatured = featuredPost !== null && currentPage === 1;
  const hideEmptyGrid = showFeatured && visiblePosts.length === 0 && totalCount === 0;
  const displayCount = totalCount + (showFeatured ? 1 : 0);
  const rootCategories = categoryTree.filter((node) => node.postCount > 0);

  return (
    <div id="archive-top" className="wrap ref-page scroll-mt-24">
      <JsonLd data={breadcrumbJsonLd([{ name: "خانه", path: "/" }, { name: BLOG_INDEX_INTRO.title, path: "/blog" }])} />
      <JsonLd data={archiveJsonLd({ name: BLOG_INDEX_INTRO.title, path: "/blog", description: BLOG_INDEX_INTRO.description, posts: visiblePosts, totalCount: displayCount })} />
      <PaginationScrollTop targetId="archive-top" />

      <ReferenceHero
        eyebrow={BLOG_INDEX_INTRO.eyebrow}
        title={BLOG_INDEX_INTRO.title}
        description={BLOG_INDEX_INTRO.description}
        korean="태권도"
        crumbs={[{ name: "خانه", path: "/" }, { name: BLOG_INDEX_INTRO.title }]}
        aside={
          <BlogHeroAside
            featuredPost={showFeatured ? featuredPost : null}
            categories={rootCategories}
          />
        }
        stats={[
          ...(totalArticles > 0
            ? [{ value: toFaDigits(totalArticles), label: BLOG_INDEX_LABELS.articlesStat }]
            : []),
          ...(rootCategories.length > 0
            ? [
                {
                  value: toFaDigits(rootCategories.length),
                  label: BLOG_INDEX_LABELS.categoriesStat,
                },
              ]
            : []),
        ]}
      >
        <BlogSearch
          action="/blog"
          query={query}
          category={activeCategory?.path}
          variant="hero"
        />
        <div className="ref-actions">
          <Link href="#articles" className="btn btn-red">
            {BLOG_INDEX_LABELS.browseAction}
          </Link>
          <Link
            href="/techniques"
            className="btn border border-white/40 text-white hover:bg-white/10"
          >
            {BLOG_INDEX_LABELS.techniquesAction}
          </Link>
        </div>
      </ReferenceHero>

      <div id="articles" className="scroll-mt-24">
        <ReferenceSectionHead
          eyebrow={sectionEyebrow}
          title={sectionTitle}
          action={
            activeCategory || query ? (
              <Link href="/blog" className="ref-tag">
                {BLOG_INDEX_LABELS.clearFilter}
              </Link>
            ) : undefined
          }
        />

        <div className="ref-toolbar ref-archive-toolbar">
          <ArchiveChips label={BLOG_INDEX_LABELS.filterNav} chips={chips} />
        </div>
        <p className="ref-archive-status" role="status">
          {toFaDigits(displayCount)} {BLOG_INDEX_LABELS.resultsSuffix}
          {activeCategory ? <> · {activeCategory.name}</> : null}
          {totalPages > 1 ? (
            <>
              {" · "}
              {BLOG_INDEX_LABELS.pageLabel} {toFaDigits(currentPage)}{" "}
              {BLOG_INDEX_LABELS.pageOfLabel} {toFaDigits(totalPages)}
            </>
          ) : null}
          {query ? (
            <>
              {" · "}
              <Link
                href={buildArchiveHref("/blog", { category: activeCategory?.path })}
                className="ref-meta-link"
              >
                {BLOG_SEARCH.clear}
              </Link>
            </>
          ) : null}
        </p>

        {hideEmptyGrid ? null : (
          <PostGrid
            posts={visiblePosts}
            emptyTitle={
              query
                ? BLOG_INDEX_LABELS.searchEmptyTitle
                : activeCategory
                  ? BLOG_INDEX_LABELS.categoryEmptyTitle
                  : BLOG_INDEX_LABELS.emptyTitle
            }
            emptyDescription={
              query
                ? BLOG_INDEX_LABELS.searchEmptyState
                : activeCategory
                  ? BLOG_INDEX_LABELS.categoryEmptyState
                  : BLOG_INDEX_LABELS.emptyState
            }
            emptyAction={
              query || activeCategory ? (
                <>
                  {query ? (
                    <Link
                      href={buildArchiveHref("/blog", {
                        category: activeCategory?.path,
                      })}
                      className="btn btn-ink"
                    >
                      {BLOG_SEARCH.clear}
                    </Link>
                  ) : null}
                  <Link href="/blog" className="btn btn-ghost">
                    {BLOG_INDEX_LABELS.allCategories}
                  </Link>
                </>
              ) : undefined
            }
          />
        )}

        <BlogPagination
          currentPage={currentPage}
          totalPages={totalPages}
          hrefFor={(targetPage) =>
            buildArchiveHref("/blog", {
              query,
              category: activeCategory?.path,
              page: targetPage,
            })
          }
        />
      </div>

      {rootCategories.length > 0 ? (
        <section className="ref-section">
          <ReferenceSectionHead
            eyebrow={BLOG_CATEGORIES_SECTION.eyebrow}
            title={BLOG_CATEGORIES_SECTION.title}
            description={BLOG_CATEGORIES_SECTION.description}
          />
          <CategoryCards categories={rootCategories} query={query} />
        </section>
      ) : null}

      <ReferenceCta
        title={BLOG_APP_CTA.title}
        description={BLOG_APP_CTA.description}
        actionLabel={BLOG_APP_CTA.actionLabel}
        actionHref={settings.appDownloadUrl ?? BLOG_APP_CTA.fallbackHref}
      />
    </div>
  );
}
