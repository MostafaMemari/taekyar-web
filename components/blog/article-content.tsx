import { ArchiveChips } from "@/components/blog/archive-chips";
import { POST_LABELS } from "@/data/blog/post-config";
import type { BlogPost } from "@/lib/blog";
import { htmlToPlainText, injectHeadingIds, sanitizePostHtml } from "@/lib/blog/post-content";
import { tagHref } from "@/lib/routes";

export function TagPills({ tags }: { tags: BlogPost["tags"] }) {
  if (tags.length === 0) return null;

  return (
    <ArchiveChips
      label={POST_LABELS.tagsLabel}
      chips={tags.map((tag) => ({ name: tag.name, path: tagHref(tag.slug) }))}
    />
  );
}

export function PostTags({ tags }: { tags: BlogPost["tags"] }) {
  if (tags.length === 0) return null;

  return (
    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--line)] pt-6">
      <span className="text-sm font-extrabold">{POST_LABELS.tagsLabel}</span>
      <TagPills tags={tags} />
    </div>
  );
}

interface ArticleContentProps {
  post: BlogPost;
  content: string;
}

export function ArticleContent({ post, content }: ArticleContentProps) {
  const sanitized = sanitizePostHtml(content);
  const hasContent = htmlToPlainText(sanitized).trim().length > 0;
  return (
    <div>
      <div className="ref-card">
        {hasContent ? (
          <div
            className="ref-prose [&_h2]:scroll-mt-24 [&_h3]:scroll-mt-24 [&_h4]:scroll-mt-24 [&_iframe]:max-w-full [&_video]:max-w-full"
            dangerouslySetInnerHTML={{ __html: injectHeadingIds(sanitized) }}
          />
        ) : (
          <p className="ref-meta">متن این مقاله هنوز کامل نشده است؛ به زودی به روز می شود.</p>
        )}
      </div>
      <PostTags tags={post.tags} />
    </div>
  );
}
