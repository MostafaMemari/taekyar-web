import { CommentItem } from "@/components/blog/comments/comment-item";
import { ReferenceEmpty } from "@/components/reference/reference-ui";
import type { PostComment } from "@/data/blog/comments";

const EMPTY_STATE_COPY = {
  title: "هنوز دیدگاهی ثبت نشده",
  description: "اولین نفری باش که درباره این مقاله نظر می‌دهد و گفتگو را شروع می‌کند.",
} as const;

interface CommentListProps {
  comments: PostComment[];
  postSlug: string;
}

export function CommentList({ comments, postSlug }: CommentListProps) {
  if (comments.length === 0) {
    return (
      <ReferenceEmpty
        title={EMPTY_STATE_COPY.title}
        description={EMPTY_STATE_COPY.description}
      />
    );
  }

  return (
    <ul className="grid gap-4">
      {comments.map((comment) => (
        <li key={comment.id} className="min-w-0">
          <CommentItem comment={comment} postSlug={postSlug} />
        </li>
      ))}
    </ul>
  );
}
