"use client";

import { CornerDownLeft } from "lucide-react";

import { CommentAvatar, CommentRole } from "@/components/blog/comments/comment-avatar";
import { CommentDialog } from "@/components/blog/comments/comment-dialog";
import { ReplyItem } from "@/components/blog/comments/reply-item";
import { COMMENT_REPLY_LABELS, type PostComment } from "@/data/blog/comments";

interface CommentItemProps {
  comment: PostComment;
  postSlug: string;
}

export function CommentItem({ comment, postSlug }: CommentItemProps) {
  const hasReplies = Boolean(comment.replies?.length);

  return (
    <article className="ref-card">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <CommentAvatar author={comment.author} />
        <h3 className="min-w-0 max-w-full truncate text-[15px]">{comment.author}</h3>
        <CommentRole role={comment.role} team={comment.isTeamAuthor} />
        <span className="ref-meta ms-auto">{comment.date}</span>
        <CommentDialog
          postSlug={postSlug}
          parentId={comment.id}
          parentAuthor={comment.author}
          trigger={
            <button type="button" className="ref-tag gap-1.5">
              <CornerDownLeft aria-hidden="true" className="size-3.5" />
              {COMMENT_REPLY_LABELS.replyButton}
            </button>
          }
        />
      </header>

      <div className="border-t border-[var(--line)] pt-3 text-[15px] leading-8">
        {comment.message}
      </div>

      {hasReplies ? (
        <section
          aria-label={COMMENT_REPLY_LABELS.threadLabel}
          className="rounded-2xl bg-[var(--surface2)] p-2"
        >
          <ul className="grid gap-1">
            {comment.replies!.map((reply) => (
              <li key={reply.id} className="min-w-0">
                <ReplyItem reply={reply} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
