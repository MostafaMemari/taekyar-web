import Link from "next/link";

import { BlogCard } from "@/components/blog/blog-card";
import { ReferenceEmpty } from "@/components/reference/reference-ui";
import { BLOG_INDEX_LABELS } from "@/data/blog/index-page";
import type { BlogPost } from "@/lib/blog";

export function PostGrid({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) {
    return (
      <ReferenceEmpty
        title={BLOG_INDEX_LABELS.emptyTitle}
        description={BLOG_INDEX_LABELS.emptyState}
        action={
          <Link href="/blog" className="btn btn-ink">
            {BLOG_INDEX_LABELS.allCategories}
          </Link>
        }
      />
    );
  }

  return (
    <div className="ref-grid">
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
}
