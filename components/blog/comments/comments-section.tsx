"use client";

import { PenLine } from "lucide-react";

import { CommentDialog } from "@/components/blog/comments/comment-dialog";
import { usePostComments } from "@/hooks/use-post-comments";
import { CommentList } from "@/components/blog/comments/comment-list";
import { ReferenceSectionHead } from "@/components/reference/reference-ui";
import { COMMENTS_LABELS, type PostComment } from "@/data/blog/comments";
import { toFaDigits } from "@/lib/utils";

function countComments(comments: PostComment[]): number {
  return comments.reduce(
    (total, comment) => total + 1 + (comment.replies?.length ?? 0),
    0,
  );
}

interface CommentsSectionProps {
  comments: PostComment[];
  postSlug: string;
}

export function CommentsSection({ comments: initialComments, postSlug }: CommentsSectionProps) {
  const comments = usePostComments(postSlug, initialComments);
  const totalComments = countComments(comments);

  return (
    <section aria-label={COMMENTS_LABELS.title} className="mt-12">
      <ReferenceSectionHead
        eyebrow={COMMENTS_LABELS.eyebrow}
        title={COMMENTS_LABELS.title}
        description={
          totalComments > 0
            ? `${toFaDigits(totalComments)} ${COMMENTS_LABELS.countSuffix}`
            : undefined
        }
        action={
          <CommentDialog
            postSlug={postSlug}
            trigger={
              <button type="button" className="btn btn-red">
                <PenLine aria-hidden="true" className="size-4" />
                {COMMENTS_LABELS.addCommentButton}
              </button>
            }
          />
        }
      />

      <CommentList comments={comments} postSlug={postSlug} />
    </section>
  );
}
