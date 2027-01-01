import type { ReactNode } from "react";
import Link from "next/link";

import { BlogCard } from "@/components/blog/blog-card";
import { ReferenceEmpty } from "@/components/reference/reference-ui";
import { BLOG_INDEX_LABELS } from "@/data/blog/index-page";
import type { BlogPost } from "@/lib/blog";

interface PostGridProps {
  posts: BlogPost[];
  titleAs?: "h2" | "h3";
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
}

export function PostGrid({
  posts,
  titleAs = "h3",
  emptyTitle = BLOG_INDEX_LABELS.emptyTitle,
  emptyDescription = BLOG_INDEX_LABELS.emptyState,
  emptyAction,
}: PostGridProps) {
  if (posts.length === 0) {
    return (
      <ReferenceEmpty
        title={emptyTitle}
        description={emptyDescription}
        action={
          emptyAction ?? (
            <Link href="/blog" className="btn btn-ink">
              {BLOG_INDEX_LABELS.allCategories}
            </Link>
          )
        }
      />
    );
  }

  return (
    <div className="ref-grid">
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} titleAs={titleAs} />
      ))}
    </div>
  );
}
