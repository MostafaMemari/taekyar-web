import Link from "next/link";
import { ArrowLeft, FolderOpen } from "lucide-react";

import { BLOG_CATEGORIES_SECTION } from "@/data/blog/index-page";
import type { PublicCategoryNode } from "@/lib/blog/categories";
import { categoryHref } from "@/lib/routes";
import { toFaDigits } from "@/lib/utils";

interface CategoryCardsProps {
  categories: PublicCategoryNode[];
  query?: string;
}

function categoryCardHref(path: string, query?: string): string {
  const base = categoryHref(path);
  return query ? `${base}?q=${encodeURIComponent(query)}` : base;
}

export function CategoryCards({ categories, query }: CategoryCardsProps) {
  const visible = categories.filter((category) => category.postCount > 0);
  if (visible.length === 0) return null;

  return (
    <div className="ref-cat-grid">
      {visible.map((category) => {
        const children = category.children.filter((child) => child.postCount > 0);
        return (
          <article key={category.id} className="ref-cat-card ref-card-hover relative">
            <div className="ref-cat-head">
              <span aria-hidden="true" className="ref-cat-icon">
                <FolderOpen className="size-5" />
              </span>
              <div className="min-w-0">
                <h3 title={category.name}>
                  <Link
                    href={categoryCardHref(category.path, query)}
                    className="rounded-sm before:absolute before:inset-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--blue)]/50"
                  >
                    {category.name}
                  </Link>
                </h3>
                <p>
                  {toFaDigits(category.postCount)} {BLOG_CATEGORIES_SECTION.articlesSuffix}
                </p>
              </div>
            </div>
            {children.length > 0 ? (
              <div className="ref-cat-children relative z-10">
                {children.slice(0, 4).map((child) => (
                  <Link key={child.id} href={categoryCardHref(child.path, query)}>
                    {child.name}
                  </Link>
                ))}
              </div>
            ) : null}
            <span className="ref-cat-action" aria-hidden="true">
              {BLOG_CATEGORIES_SECTION.viewAction}
              <ArrowLeft className="size-4" />
            </span>
          </article>
        );
      })}
    </div>
  );
}
