import type { LucideIcon } from "lucide-react";

import { ArchiveChips } from "@/components/blog/archive-chips";
import { BlogPagination } from "@/components/blog/pagination";
import { PaginationScrollTop } from "@/components/blog/pagination-scroll-top";
import { PostGrid } from "@/components/blog/post-grid";
import { TaxonomySeoContent } from "@/components/blog/taxonomy-seo-content";
import { ReferenceHero } from "@/components/reference/reference-ui";
import { BLOG_INDEX_LABELS } from "@/data/blog/index-page";
import type { BlogPost } from "@/lib/blog";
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
  imageUrl?: string | null;
  imageAlt?: string | null;
  placeholderIcon?: LucideIcon;
  posts: BlogPost[];
  totalCount: number;
  breadcrumbs: TaxonomyBreadcrumb[];
  pagination?: TaxonomyPagination;
  chips?: TaxonomyChip[];
  chipsLabel: string;
  chipActivePath?: string;
  allChip?: { name: string; path: string };
}

export function TaxonomyArchive({
  eyebrow,
  title,
  titlePrefix,
  description,
  imageUrl,
  imageAlt,
  placeholderIcon,
  posts,
  totalCount,
  breadcrumbs,
  pagination,
  chips,
  chipsLabel,
  chipActivePath,
  allChip,
}: TaxonomyArchiveProps) {
  const heading = titlePrefix ? `${titlePrefix} ${title}` : title;
  const seenPaths = new Set<string>();
  const chipItems = [
    ...(allChip ? [{ ...allChip, active: false }] : []),
    ...(chips ?? []).map((chip) => ({ ...chip, active: chip.path === chipActivePath })),
  ].filter((chip) => {
    if (seenPaths.has(chip.path)) return false;
    seenPaths.add(chip.path);
    return true;
  });

  return (
    <div id="archive-top" className="wrap ref-page scroll-mt-24">
      <PaginationScrollTop targetId="archive-top" />

      <ReferenceHero
        eyebrow={eyebrow}
        title={heading}
        crumbs={breadcrumbs}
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
      />

      {chipItems.length > 0 ? (
        <div className="ref-toolbar">
          <ArchiveChips label={chipsLabel} chips={chipItems} />
          <p className="ref-meta">
            {toFaDigits(totalCount)} {BLOG_INDEX_LABELS.resultsSuffix}
            {pagination && pagination.totalPages > 1 ? (
              <>
                {" · "}
                {BLOG_INDEX_LABELS.pageLabel} {toFaDigits(pagination.currentPage)}{" "}
                {BLOG_INDEX_LABELS.pageOfLabel} {toFaDigits(pagination.totalPages)}
              </>
            ) : null}
          </p>
        </div>
      ) : null}

      <PostGrid posts={posts} />

      {pagination ? (
        <BlogPagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          hrefFor={pagination.hrefFor}
        />
      ) : null}

      {description ? (
        <TaxonomySeoContent
          title={title}
          content={description}
          imageUrl={imageUrl}
          imageAlt={imageAlt}
          placeholderIcon={placeholderIcon}
        />
      ) : null}
    </div>
  );
}
