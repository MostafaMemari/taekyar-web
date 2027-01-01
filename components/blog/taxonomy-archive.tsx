import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import { ArchiveChips } from "@/components/blog/archive-chips";
import { BlogHeroAside } from "@/components/blog/blog-hero-aside";
import { BlogPagination } from "@/components/blog/pagination";
import { BlogSearch } from "@/components/blog/blog-search";
import { CategoryCards } from "@/components/blog/category-cards";
import { PaginationScrollTop } from "@/components/blog/pagination-scroll-top";
import { PostGrid } from "@/components/blog/post-grid";
import { TaxonomySeoContent } from "@/components/blog/taxonomy-seo-content";
import {
  ReferenceCta,
  ReferenceHero,
  ReferenceSectionHead,
} from "@/components/reference/reference-ui";
import { BLOG_INDEX_LABELS, BLOG_SEARCH } from "@/data/blog/index-page";
import { BLOG_APP_CTA } from "@/data/blog/post-config";
import type { BlogPost } from "@/lib/blog";
import type { PublicCategoryNode } from "@/lib/blog/categories";
import { htmlToPlainText } from "@/lib/blog/post-content";
import { toFaDigits } from "@/lib/utils";

export interface TaxonomyBreadcrumb {
  name: string;
  path: string;
}

export interface TaxonomyPagination {
  currentPage: number;
  totalPages: number;
  hrefFor: (page: number) => string;
}

export interface TaxonomyChip {
  name: string;
  path: string;
}

interface TaxonomyArchiveProps {
  eyebrow: string;
  title: string;
  titlePrefix?: string;
  description?: string | null;
  fallbackDescription: string;
  imageUrl?: string | null;
  imageAlt?: string | null;
  placeholderIcon?: LucideIcon;
  posts: BlogPost[];
  totalCount: number;
  breadcrumbs: TaxonomyBreadcrumb[];
  basePath: string;
  query: string;
  searchPlaceholder: string;
  emptyTitle: string;
  emptyState: string;
  pagination?: TaxonomyPagination;
  chips?: TaxonomyChip[];
  chipsLabel: string;
  chipActivePath?: string;
  allChip?: { name: string; path: string };
  subcategories?: PublicCategoryNode[];
  subcategoriesEyebrow?: string;
  subcategoriesTitle?: string;
  appDownloadUrl?: string | null;
}

const HERO_DESCRIPTION_LIMIT = 220;

export function TaxonomyArchive({
  eyebrow,
  title,
  titlePrefix,
  description,
  fallbackDescription,
  imageUrl,
  imageAlt,
  placeholderIcon,
  posts,
  totalCount,
  breadcrumbs,
  basePath,
  query,
  searchPlaceholder,
  emptyTitle,
  emptyState,
  pagination,
  chips,
  chipsLabel,
  chipActivePath,
  allChip,
  subcategories,
  subcategoriesEyebrow,
  subcategoriesTitle,
  appDownloadUrl,
}: TaxonomyArchiveProps) {
  const heading = titlePrefix ? `${titlePrefix} ${title}` : title;
  const seenPaths = new Set<string>();
  const chipItems = [
    ...(allChip ? [{ ...allChip, active: false }] : []),
    ...(chips ?? []).map((chip) => ({
      ...chip,
      active:
        chipActivePath !== undefined &&
        (chip.path === chipActivePath || chip.path.startsWith(`${chipActivePath}?`)),
    })),
  ].filter((chip) => {
    if (seenPaths.has(chip.path)) return false;
    seenPaths.add(chip.path);
    return true;
  });

  const plainDescription = description ? htmlToPlainText(description) : "";
  const heroDescription =
    plainDescription.length > HERO_DESCRIPTION_LIMIT
      ? `${plainDescription.slice(0, HERO_DESCRIPTION_LIMIT).trim()}…`
      : plainDescription || fallbackDescription;
  const showSeoContent = plainDescription.length > HERO_DESCRIPTION_LIMIT;
  const visibleSubcategories = (subcategories ?? []).filter(
    (category) => category.postCount > 0,
  );

  return (
    <div id="archive-top" className="wrap ref-page scroll-mt-24">
      <PaginationScrollTop targetId="archive-top" />

      <ReferenceHero
        eyebrow={eyebrow}
        title={heading}
        description={heroDescription}
        crumbs={breadcrumbs}
        aside={
          posts[0] ? (
            <BlogHeroAside
              featuredPost={posts[0]}
              categories={visibleSubcategories}
              eyebrow="تازه ترین مقاله این بخش"
            />
          ) : undefined
        }
        stats={
          totalCount > 0
            ? [
                {
                  value: toFaDigits(totalCount),
                  label: BLOG_INDEX_LABELS.resultsSuffix,
                },
              ]
            : undefined
        }
      >
        <BlogSearch
          action={basePath}
          query={query}
          placeholder={searchPlaceholder}
          variant="hero"
        />
      </ReferenceHero>

      <div className="ref-toolbar">
        {chipItems.length > 0 ? (
          <ArchiveChips label={chipsLabel} chips={chipItems} />
        ) : null}
        <p className="ref-meta" role="status">
          {query ? (
            <>
              {BLOG_INDEX_LABELS.searchResultsPrefix} «{query}» ·{" "}
            </>
          ) : null}
          {toFaDigits(totalCount)} {BLOG_INDEX_LABELS.resultsSuffix}
          {pagination && pagination.totalPages > 1 ? (
            <>
              {" · "}
              {BLOG_INDEX_LABELS.pageLabel} {toFaDigits(pagination.currentPage)}{" "}
              {BLOG_INDEX_LABELS.pageOfLabel} {toFaDigits(pagination.totalPages)}
            </>
          ) : null}
          {query ? (
            <>
              {" · "}
              <Link href={basePath} className="ref-meta-link">
                {BLOG_SEARCH.clear}
              </Link>
            </>
          ) : null}
        </p>
      </div>

      <PostGrid
        posts={posts}
        titleAs="h2"
        emptyTitle={query ? BLOG_INDEX_LABELS.searchEmptyTitle : emptyTitle}
        emptyDescription={query ? BLOG_INDEX_LABELS.searchEmptyState : emptyState}
        emptyAction={
          query ? (
            <>
              <Link href={basePath} className="btn btn-ink">
                {BLOG_SEARCH.clear}
              </Link>
              <Link href="/blog" className="btn btn-ghost">
                {BLOG_INDEX_LABELS.allCategories}
              </Link>
            </>
          ) : (
            <Link href="/blog" className="btn btn-ink">
              {BLOG_INDEX_LABELS.allCategories}
            </Link>
          )
        }
      />

      {pagination ? (
        <BlogPagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          hrefFor={pagination.hrefFor}
        />
      ) : null}

      {visibleSubcategories.length > 0 && subcategoriesTitle ? (
        <section className="ref-section">
          <ReferenceSectionHead eyebrow={subcategoriesEyebrow} title={subcategoriesTitle} />
          <CategoryCards categories={visibleSubcategories} query={query} />
        </section>
      ) : null}

      {(showSeoContent || imageUrl) && description ? (
        <TaxonomySeoContent
          title={title}
          content={description}
          imageUrl={imageUrl}
          imageAlt={imageAlt}
          placeholderIcon={showSeoContent ? placeholderIcon : undefined}
        />
      ) : null}

      <ReferenceCta
        title={BLOG_APP_CTA.title}
        description={BLOG_APP_CTA.description}
        actionLabel={BLOG_APP_CTA.actionLabel}
        actionHref={appDownloadUrl ?? BLOG_APP_CTA.fallbackHref}
      />
    </div>
  );
}
