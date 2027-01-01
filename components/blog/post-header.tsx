import { CalendarDays, Clock, PenLine } from "lucide-react";

import { ArchiveChips } from "@/components/blog/archive-chips";
import { ReferenceCrumbs } from "@/components/reference/reference-ui";
import { BLOG_INDEX_LABELS } from "@/data/blog/index-page";
import { POST_LABELS } from "@/data/blog/post-config";
import type { BlogPost } from "@/lib/blog";
import { categoryHref } from "@/lib/routes";
import { formatFaDate, toFaDigits } from "@/lib/utils";

interface PostHeaderProps {
  post: BlogPost;
  trail: Array<{ name: string; path: string }>;
}

export function PostHeader({ post, trail }: PostHeaderProps) {
  const ancestors = trail.slice(0, -1);
  const crumbs = [
    { name: "خانه", path: "/" },
    { name: "مجله تک یار", path: "/blog" },
    ...ancestors,
  ];
  const categoryChips = post.categories.map((category) => ({
    name: category.name,
    path: categoryHref(category.path),
    active: category.path === post.categoryPath,
  }));

  return (
    <header className="ref-article-head">
      <ReferenceCrumbs items={crumbs} />

      {categoryChips.length > 0 ? (
        <div className="mb-4 flex justify-center">
          <ArchiveChips label={BLOG_INDEX_LABELS.filterNav} chips={categoryChips} />
        </div>
      ) : null}

      <h1>{post.title}</h1>

      {post.excerpt ? <p className="ref-lead">{post.excerpt}</p> : null}

      <div className="ref-meta mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        <span className="inline-flex items-center gap-1.5">
          <PenLine aria-hidden="true" className="size-4 text-[var(--red)]" />
          {POST_LABELS.author}
        </span>
        {post.date ? (
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays aria-hidden="true" className="size-4 text-[var(--red)]" />
            <time dateTime={post.date.toISOString()}>{formatFaDate(post.date)}</time>
          </span>
        ) : null}
        {post.readTimeMinutes ? (
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden="true" className="size-4 text-[var(--red)]" />
            {toFaDigits(post.readTimeMinutes)} {POST_LABELS.readTimeSuffix}
          </span>
        ) : null}
      </div>
    </header>
  );
}
