import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Clock, Newspaper } from "lucide-react";

import { BLOG_FEATURED, BLOG_INDEX_LABELS } from "@/data/blog/index-page";
import type { BlogPost } from "@/lib/blog";
import { resolveCoverImage } from "@/lib/media/cover-image";
import { categoryHref, postHref } from "@/lib/routes";
import { formatFaDate, toFaDigits } from "@/lib/utils";

export function FeaturedPost({ post }: { post: BlogPost }) {
  const cover = resolveCoverImage(post.coverImage ?? post.categoryImage);
  const date = post.date ?? post.createdAt;

  return (
    <section aria-label={BLOG_FEATURED.sectionLabel}>
      <article className="ref-featured ref-card-hover relative">
        <div className="ref-featured-media">
          {cover ? (
            <Image
              src={cover}
              alt={post.coverImageAlt || post.title}
              width={960}
              height={640}
              priority
              unoptimized
              sizes="(max-width: 860px) 92vw, 560px"
            />
          ) : (
            <div aria-hidden="true" className="ref-featured-placeholder">
              <Newspaper className="size-14" />
              {post.category ? <span>{post.category}</span> : null}
            </div>
          )}
        </div>

        <div className="ref-featured-body">
          <span className="eyebrow">{BLOG_FEATURED.eyebrow}</span>

          {post.category && post.categoryPath ? (
            <Link
              href={categoryHref(post.categoryPath)}
              className="ref-featured-category relative z-10"
            >
              {post.category}
            </Link>
          ) : null}

          <h2>
            <Link
              href={postHref(post.slug)}
              className="rounded-sm before:absolute before:inset-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--blue)]/50"
            >
              {post.title}
            </Link>
          </h2>

          {post.excerpt ? <p className="line-clamp-3">{post.excerpt}</p> : null}

          <div className="ref-featured-meta">
            <span>
              <CalendarDays aria-hidden="true" className="size-4" />
              <time dateTime={date.toISOString()}>{formatFaDate(date)}</time>
            </span>
            {post.readTimeMinutes ? (
              <span>
                <Clock aria-hidden="true" className="size-4" />
                {toFaDigits(post.readTimeMinutes)} {BLOG_INDEX_LABELS.readTimeSuffix}
              </span>
            ) : null}
          </div>

          <span className="ref-featured-action" aria-hidden="true">
            {BLOG_FEATURED.readAction}
            <ArrowLeft className="size-4" />
          </span>
        </div>
      </article>
    </section>
  );
}
