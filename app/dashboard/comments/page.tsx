import Link from "next/link";
import { ExternalLink } from "lucide-react";

import { CommentActions } from "@/components/dashboard/comments/comment-actions";
import { DashboardEmptyState } from "@/components/dashboard/shared/dashboard-empty-state";
import { DashboardPageHeader } from "@/components/dashboard/shared/dashboard-page-header";
import { PaginationNav } from "@/components/dashboard/shared/pagination-nav";
import { resolveCommentTone, StatusBadge } from "@/components/dashboard/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { CommentStatus } from "@/lib/admin/types";
import { COMMENT_STATUS_META, COMMENTS_ADMIN_LABELS } from "@/data/dashboard/ui";
import { prisma } from "@/lib/prisma";
import { cn, formatFaDate, toFaDigits } from "@/lib/utils";

const STATUS_FILTERS: CommentStatus[] = ["PENDING", "APPROVED", "REJECTED"];
const COMMENTS_PER_PAGE = 10;

interface CommentEntry {
  id: string;
  author: string;
  role: string;
  isTeamAuthor: boolean;
  createdAt: Date;
  message: string;
  status: CommentStatus;
}

interface CommentRow extends CommentEntry {
  post: { title: string; slug: string; status: string; deletedAt: Date | null };
  replies: CommentEntry[];
}

interface CommentsPageProps {
  searchParams: Promise<{ status?: string; page?: string }>;
}

export default async function DashboardCommentsPage({ searchParams }: CommentsPageProps) {
  const { status, page } = await searchParams;
  const statusFilter = STATUS_FILTERS.find((candidate) => candidate === status);

  const where = statusFilter
    ? {
        parentId: null,
        OR: [{ status: statusFilter }, { replies: { some: { status: statusFilter } } }],
      }
    : { parentId: null };

  const [counts, total] = await Promise.all([
    prisma.comment.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.comment.count({ where }),
  ]);
  const totalPages = Math.max(1, Math.ceil(total / COMMENTS_PER_PAGE));
  const currentPage = Math.min(Math.max(Number(page) || 1, 1), totalPages);
  const comments = await prisma.comment.findMany({
    where,
    orderBy: { createdAt: "desc" },
    skip: (currentPage - 1) * COMMENTS_PER_PAGE,
    take: COMMENTS_PER_PAGE,
    include: {
      post: { select: { title: true, slug: true, status: true, deletedAt: true } },
      replies: {
        orderBy: { createdAt: "asc" },
        ...(statusFilter ? { where: { status: statusFilter } } : {}),
      },
    },
  });

  const countByStatus = new Map(counts.map((entry) => [entry.status, entry._count._all]));
  const totalCount = STATUS_FILTERS.reduce((sum, key) => sum + (countByStatus.get(key) ?? 0), 0);

  const filters = [
    { key: null, label: COMMENTS_ADMIN_LABELS.filterAll, count: totalCount },
    ...STATUS_FILTERS.map((key) => ({
      key,
      label: COMMENT_STATUS_META[key].label,
      count: countByStatus.get(key) ?? 0,
    })),
  ];

  function buildHref(targetPage: number, statusKey?: CommentStatus | null) {
    const params = new URLSearchParams();
    if (statusKey) params.set("status", statusKey);
    if (targetPage > 1) params.set("page", String(targetPage));
    const queryString = params.toString();
    return queryString ? `/dashboard/comments?${queryString}` : "/dashboard/comments";
  }

  return (
    <div className="space-y-5">
      <DashboardPageHeader title={COMMENTS_ADMIN_LABELS.title} description={COMMENTS_ADMIN_LABELS.description} />

      <nav
        aria-label={COMMENTS_ADMIN_LABELS.title}
        className="flex flex-wrap items-center gap-1.5 rounded-xl border border-border bg-card p-1.5"
      >
        {filters.map((filter) => {
          const href = buildHref(1, filter.key);
          const active = (statusFilter ?? null) === filter.key;

          return (
            <Link
              key={filter.label}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-lg px-3 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 motion-reduce:transition-none",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {filter.label}
              <span
                className={cn(
                  "rounded-md px-1.5 py-0.5 text-[11px] font-semibold tabular-nums",
                  active ? "bg-primary-foreground/20" : "bg-muted",
                )}
              >
                {toFaDigits(filter.count)}
              </span>
            </Link>
          );
        })}
      </nav>

      <p role="status" className="sr-only">
        {toFaDigits(total)} {COMMENTS_ADMIN_LABELS.resultsSuffix}
        {statusFilter ? ` · ${COMMENT_STATUS_META[statusFilter].label}` : ""}
      </p>

      {comments.length === 0 ? (
        <Card className="gap-0 rounded-xl p-0 shadow-none">
          <DashboardEmptyState
            title={COMMENTS_ADMIN_LABELS.empty}
            hint="دیدگاهی با این فیلتر یافت نشد — فیلتر را تغییر دهید یا منتظر دیدگاه جدید باشید."
          />
        </Card>
      ) : (
        <ul className="space-y-3">
          {comments.map((comment) => (
            <CommentRowItem key={comment.id} comment={comment} />
          ))}
        </ul>
      )}

      {totalPages > 1 ? (
        <PaginationNav
          currentPage={currentPage}
          totalPages={totalPages}
          total={total}
          buildHref={(page) => buildHref(page, statusFilter)}
          labels={COMMENTS_ADMIN_LABELS}
        />
      ) : null}
    </div>
  );
}

function CommentRowItem({ comment }: { comment: CommentRow }) {
  return (
    <li>
      <Card className="gap-0 rounded-xl p-0 shadow-none">
        <div className="p-4 sm:p-5">
          <CommentBody comment={comment} post={comment.post} />

          {comment.replies.length > 0 ? (
            <div className="mt-4 rounded-lg border border-border bg-surface-muted p-3">
              <p className="pb-2 text-[11px] font-semibold tracking-wide text-muted-foreground">
                {COMMENTS_ADMIN_LABELS.repliesLabel} · {toFaDigits(comment.replies.length)} پاسخ
              </p>
              <ul className="space-y-2">
                {comment.replies.map((reply) => (
                  <li key={reply.id} className="rounded-lg border border-border bg-card px-3 py-3">
                    <CommentBody comment={reply} post={comment.post} variant="reply" />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </Card>
    </li>
  );
}

function CommentBody({
  comment,
  post,
  variant = "comment",
}: {
  comment: CommentEntry;
  post: { title: string; slug: string; status: string; deletedAt: Date | null };
  variant?: "comment" | "reply";
}) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {variant === "reply" ? (
          <Badge variant="outline" className="rounded-md border-border bg-muted px-1.5 text-[10px] font-semibold text-muted-foreground">
            {COMMENTS_ADMIN_LABELS.replyTag}
          </Badge>
        ) : null}

        <h3
          className={cn(
            "max-w-full truncate text-[13px] font-bold leading-5 text-foreground",
            comment.isTeamAuthor && "text-primary",
          )}
        title={comment.author}
        >
          {comment.author}
        </h3>

        <StatusBadge tone={resolveCommentTone(comment.status)}>
          {COMMENT_STATUS_META[comment.status].label}
        </StatusBadge>

        <time className="ms-auto whitespace-nowrap text-[11px] font-medium tabular-nums text-muted-foreground">
          {formatFaDate(comment.createdAt)}
        </time>
      </div>

      <p className="mt-3 break-words text-pretty text-[13.5px] leading-7 text-foreground/80 [overflow-wrap:anywhere]">{comment.message}</p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
        {post.status === "PUBLISHED" && !post.deletedAt ? (
          <Link
            href={`/blog/${post.slug}`}
            target="_blank"
            rel="noreferrer"
            title={post.title}
            className="inline-flex h-9 min-w-0 items-center gap-1.5 rounded-lg px-2 text-[12px] font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 motion-reduce:transition-none"
          >
            <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {COMMENTS_ADMIN_LABELS.onPost}: {post.title}
            </span>
          </Link>
        ) : (
          <span title={post.title} className="inline-flex h-9 min-w-0 items-center px-2 text-[12px] font-semibold text-muted-foreground">
            <span className="truncate">
              {COMMENTS_ADMIN_LABELS.onPost}: {post.title} (منتشر نشده)
            </span>
          </span>
        )}

        <CommentActions id={comment.id} status={comment.status} />
      </div>
    </div>
  );
}
