import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Newspaper } from "lucide-react";

import { BLOG_INDEX_LABELS } from "@/data/blog/index-page";
import type { BlogPost } from "@/lib/blog";
import { resolveCoverImage } from "@/lib/media/cover-image";
import { categoryHref, postHref } from "@/lib/routes";
import { formatFaDate, toFaDigits } from "@/lib/utils";

interface BlogCardProps {
  post: BlogPost;
  titleAs?: "h2" | "h3";
}

export function BlogCard({ post, titleAs: Title = "h3" }: BlogCardProps) {
  const cover = resolveCoverImage(post.coverImage ?? post.categoryImage);
  const date = post.date ?? post.createdAt;

  return (
    <article className="article ref-article-card ref-card-hover relative h-full">
      {cover ? (
        <Image
          src={cover}
          alt={post.coverImageAlt || post.title}
          width={800}
          height={475}
          unoptimized
          sizes="(max-width: 640px) 92vw, (max-width: 920px) 46vw, 380px"
        />
      ) : (
        <div aria-hidden="true" className="ref-article-placeholder">
          <Newspaper className="size-10" />
          {post.category ? <span>{post.category}</span> : null}
        </div>
      )}

      <div className="body">
        {post.category && post.categoryPath ? (
          <Link href={categoryHref(post.categoryPath)} className="cat relative z-10 self-start">
            {post.category}
          </Link>
        ) : null}

        <Title>
          <Link
            href={postHref(post.slug)}
            className="line-clamp-2 rounded-sm before:absolute before:inset-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--blue)]/50"
          >
            {post.title}
          </Link>
        </Title>

        {post.excerpt ? <p className="line-clamp-2">{post.excerpt}</p> : null}

        <div className="foot">
          <time dateTime={date.toISOString()}>{formatFaDate(date)}</time>
          {post.readTimeMinutes ? (
            <span>
              {toFaDigits(post.readTimeMinutes)} {BLOG_INDEX_LABELS.readTimeSuffix}
            </span>
          ) : (
            <span className="ref-article-action" aria-hidden="true">
              {BLOG_INDEX_LABELS.readAction}
              <ArrowLeft className="size-4" />
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
