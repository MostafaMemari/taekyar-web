import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Newspaper } from "lucide-react";

import { BLOG_CATEGORIES_SECTION, BLOG_FEATURED, BLOG_INDEX_LABELS } from "@/data/blog/index-page";
import type { BlogPost } from "@/lib/blog";
import type { PublicCategoryNode } from "@/lib/blog/categories";
import { resolveCoverImage } from "@/lib/media/cover-image";
import { categoryHref, postHref } from "@/lib/routes";
import { toFaDigits } from "@/lib/utils";

export function BlogHeroAside({
  featuredPost,
  categories,
  eyebrow = BLOG_FEATURED.eyebrow,
}: {
  featuredPost: BlogPost | null;
  categories: PublicCategoryNode[];
  eyebrow?: string;
}) {
  if (featuredPost) {
    const cover = resolveCoverImage(featuredPost.coverImage ?? featuredPost.categoryImage);
    return (
      <aside aria-label={BLOG_FEATURED.sectionLabel} className="ref-hero-aside relative">
        <div className="ref-hero-aside-media">
          {cover ? (
            <Image
              src={cover}
              alt={featuredPost.coverImageAlt || featuredPost.title}
              width={640}
              height={320}
              priority
              unoptimized
              sizes="(max-width: 920px) 92vw, 420px"
            />
          ) : (
            <span className="flex h-full items-center justify-center text-[#9aa0ae]">
              <Newspaper aria-hidden="true" className="size-10" />
            </span>
          )}
        </div>
        <span className="eyebrow mt-4">{eyebrow}</span>
        <h2>
          <Link
            href={postHref(featuredPost.slug)}
            className="rounded-sm before:absolute before:inset-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white/60"
          >
            {featuredPost.title}
          </Link>
        </h2>
        {featuredPost.excerpt ? <p>{featuredPost.excerpt}</p> : null}
        <div className="ref-hero-aside-meta">
          <span className="inline-flex items-center gap-1.5">
            {featuredPost.readTimeMinutes ? (
              <>
                <Clock aria-hidden="true" className="size-4" />
                {toFaDigits(featuredPost.readTimeMinutes)} {BLOG_INDEX_LABELS.readTimeSuffix}
              </>
            ) : (
              featuredPost.category
            )}
          </span>
          <span className="ref-hero-aside-action" aria-hidden="true">
            {BLOG_INDEX_LABELS.readAction}
            <ArrowLeft className="size-4" />
          </span>
        </div>
      </aside>
    );
  }

  const topCategories = [...categories]
    .filter((category) => category.postCount > 0)
    .sort((a, b) => b.postCount - a.postCount)
    .slice(0, 4);
  if (topCategories.length === 0) return null;

  return (
    <aside aria-label={BLOG_CATEGORIES_SECTION.title} className="ref-hero-aside">
      <span className="eyebrow">{BLOG_CATEGORIES_SECTION.eyebrow}</span>
      <h2>{BLOG_CATEGORIES_SECTION.title}</h2>
      <p>{BLOG_CATEGORIES_SECTION.description}</p>
      <nav className="ref-hero-cat-list">
        {topCategories.map((category) => (
          <Link key={category.id} href={categoryHref(category.path)}>
            {category.name}
            <span>
              {toFaDigits(category.postCount)} {BLOG_CATEGORIES_SECTION.articlesSuffix}
            </span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
