import Image from "next/image";
import Link from "next/link";
import { Newspaper } from "lucide-react";

import { BLOG_INDEX_LABELS } from "@/data/blog/index-page";
import type { BlogPost } from "@/lib/blog";
import { r2PublicUrl } from "@/lib/media/r2-url";
import { categoryHref, postHref } from "@/lib/routes";
import { formatFaDate, toFaDigits } from "@/lib/utils";

export function BlogCard({ post }: { post: BlogPost }) {
  const cover = post.coverImage ?? post.categoryImage;
  const hasMeta = Boolean(post.date || post.readTimeMinutes);

  return (
    <article className="article ref-card-hover relative h-full transition-[transform,border-color] duration-150">
      {cover ? (
        <Image
          src={r2PublicUrl(cover)}
          alt={post.coverImageAlt || post.title}
          width={800}
          height={475}
          unoptimized
          sizes="(max-width: 640px) 92vw, (max-width: 920px) 46vw, 380px"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex aspect-[16/8] w-full items-center justify-center bg-[var(--surface2)] text-[var(--muted-text)] min-[921px]:aspect-[16/9.5]"
        >
          <Newspaper className="size-10" />
        </div>
      )}

      <div className="body">
        {post.category && post.categoryPath ? (
          <Link href={categoryHref(post.categoryPath)} className="cat relative z-10 self-start">
            {post.category}
          </Link>
        ) : null}

        <h3>
          <Link
            href={postHref(post.slug)}
            className="line-clamp-2 rounded-sm before:absolute before:inset-0 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--blue)]/50"
          >
            {post.title}
          </Link>
        </h3>

        {post.excerpt ? <p className="line-clamp-2">{post.excerpt}</p> : null}

        {hasMeta ? (
          <div className="foot">
            {post.date ? <span>{formatFaDate(post.date)}</span> : <span aria-hidden="true" />}
            {post.readTimeMinutes ? (
              <span>
                {toFaDigits(post.readTimeMinutes)} {BLOG_INDEX_LABELS.readTimeSuffix}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
