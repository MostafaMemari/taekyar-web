import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { BLOG_PAGINATION } from "@/data/blog/index-page";
import { cn, getPageItems, toFaDigits } from "@/lib/utils";

interface BlogPaginationProps {
  currentPage: number;
  totalPages: number;
  hrefFor: (page: number) => string;
}

export function BlogPagination({ currentPage, totalPages, hrefFor }: BlogPaginationProps) {
  if (totalPages <= 1) return null;

  const prevPage = currentPage > 1 ? currentPage - 1 : null;
  const nextPage = currentPage < totalPages ? currentPage + 1 : null;

  return (
    <nav aria-label={BLOG_PAGINATION.navLabel} className="mt-8 flex flex-wrap items-center justify-center gap-2">
      {prevPage !== null ? (
        <Link href={hrefFor(prevPage)} rel="prev" className="ref-tag gap-1.5">
          <ArrowRight aria-hidden="true" className="size-4" />
          {BLOG_PAGINATION.prev}
        </Link>
      ) : (
        <span aria-disabled="true" className="ref-tag gap-1.5 opacity-70">
          <ArrowRight aria-hidden="true" className="size-4" />
          {BLOG_PAGINATION.prev}
        </span>
      )}

      {getPageItems(currentPage, totalPages).map((item, index) =>
        item === "dots" ? (
          <span key={`dots-${index}`} aria-hidden="true" className="ref-meta px-1">
            …
          </span>
        ) : (
          <Link
            key={item}
            href={hrefFor(item)}
            aria-current={item === currentPage ? "page" : undefined}
            aria-label={`${BLOG_PAGINATION.goTo} ${toFaDigits(item)}`}
            className={cn("ref-tag min-w-10 justify-center", item === currentPage && "ref-tag-active")}
          >
            {toFaDigits(item)}
          </Link>
        ),
      )}

      {nextPage !== null ? (
        <Link href={hrefFor(nextPage)} rel="next" className="ref-tag gap-1.5">
          {BLOG_PAGINATION.next}
          <ArrowLeft aria-hidden="true" className="size-4" />
        </Link>
      ) : (
        <span aria-disabled="true" className="ref-tag gap-1.5 opacity-70">
          {BLOG_PAGINATION.next}
          <ArrowLeft aria-hidden="true" className="size-4" />
        </span>
      )}
    </nav>
  );
}
