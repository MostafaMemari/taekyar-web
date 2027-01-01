import { BlogCard } from "@/components/blog/blog-card";
import { ReferenceSectionHead } from "@/components/reference/reference-ui";
import { POST_LABELS } from "@/data/blog/post-config";
import type { BlogPost } from "@/lib/blog";

export function RelatedPosts({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) return null;

  return (
    <section aria-label={POST_LABELS.relatedTitle} className="ref-section">
      <ReferenceSectionHead
        eyebrow={POST_LABELS.relatedEyebrow}
        title={POST_LABELS.relatedTitle}
      />
      <div className="ref-grid">
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
