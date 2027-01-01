import { CommentAvatar, CommentRole } from "@/components/blog/comments/comment-avatar";
import type { PostComment } from "@/data/blog/comments";
import { cn } from "@/lib/utils";

export function ReplyItem({ reply }: { reply: PostComment }) {
  return (
    <article className="rounded-xl px-2.5 py-3">
      <header className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
        <CommentAvatar author={reply.author} small />
        <h4
          className={cn(
            "min-w-0 max-w-full truncate text-sm font-extrabold",
            reply.isTeamAuthor && "text-[var(--red)]",
          )}
        >
          {reply.author}
        </h4>
        <CommentRole role={reply.role} team={reply.isTeamAuthor} />
        <span className="ref-meta ms-auto">{reply.date}</span>
      </header>
      <div className="mt-2 ps-11 text-sm leading-7">{reply.message}</div>
    </article>
  );
}
