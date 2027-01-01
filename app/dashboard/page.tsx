import Link from "next/link";
import { Activity, CheckCircle2, Database, FileText, HardDrive, MessagesSquare, Plus, Swords, XCircle } from "lucide-react";

import { ActivityChart } from "@/components/dashboard/overview/activity-chart";
import { DashboardEmptyState } from "@/components/dashboard/shared/dashboard-empty-state";
import { DashboardPageHeader } from "@/components/dashboard/shared/dashboard-page-header";
import { DashboardSection } from "@/components/dashboard/shared/dashboard-section";
import { ForwardIcon } from "@/components/dashboard/shared/directional-icons";
import { StatCard } from "@/components/dashboard/shared/stat-card";
import { resolveCommentTone, StatusBadge } from "@/components/dashboard/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  COMMENT_STATUS_META,
  OVERVIEW_ACTIVITY_WEEKS,
  OVERVIEW_LABELS,
  OVERVIEW_PENDING_LIMIT,
  OVERVIEW_RECENT_POSTS_LIMIT,
  OVERVIEW_STAT_CARDS,
} from "@/data/dashboard/ui";
import { buildWeeklyActivityBuckets, getActivityWindowStart } from "@/lib/dashboard/dashboard-activity";
import { getMediaPage } from "@/lib/media/media-list";
import { prisma } from "@/lib/prisma";
import { formatFaDate, toFaDigits } from "@/lib/utils";

export const dynamic = "force-dynamic";

async function loadDashboardData() {
  const activityStart = getActivityWindowStart(OVERVIEW_ACTIVITY_WEEKS);
  const [techniquesCount, postsCount, pendingCount, pendingComments, recentPosts, recentTechniques, activityComments] =
    await Promise.all([
      prisma.technique.count({ where: { status: "PUBLISHED" } }),
      prisma.post.count({ where: { deletedAt: null, status: "PUBLISHED" } }),
      prisma.comment.count({ where: { status: "PENDING" } }),
      prisma.comment.findMany({
        where: { status: "PENDING" },
        orderBy: { createdAt: "desc" },
        take: OVERVIEW_PENDING_LIMIT,
        include: { post: { select: { title: true, slug: true, status: true, deletedAt: true } } },
      }),
      prisma.post.findMany({
        where: { deletedAt: null },
        orderBy: { updatedAt: "desc" },
        take: OVERVIEW_RECENT_POSTS_LIMIT,
        select: { slug: true, title: true, createdAt: true, status: true },
      }),
      prisma.technique.findMany({
        orderBy: { updatedAt: "desc" },
        take: OVERVIEW_RECENT_POSTS_LIMIT,
        select: {
          id: true,
          slug: true,
          name: true,
          korean: true,
          belt: true,
          status: true,
          family: { select: { name: true, slug: true } },
        },
      }),
      prisma.comment.findMany({
        where: { createdAt: { gte: activityStart } },
        select: { createdAt: true },
      }),
    ]);
  return { techniquesCount, postsCount, pendingCount, pendingComments, recentPosts, recentTechniques, activityComments };
}

export default async function DashboardOverviewPage() {
  const mediaPage = await getMediaPage({ perPage: 1 });
  let data: Awaited<ReturnType<typeof loadDashboardData>> | null = null;
  try {
    data = await loadDashboardData();
  } catch (error) {
    console.error("Failed to load dashboard overview", error);
  }

  if (!data) {
    return (
      <div className="space-y-5">
        <DashboardPageHeader title={OVERVIEW_LABELS.title} description={OVERVIEW_LABELS.description} />
        <DashboardEmptyState variant="error" title={OVERVIEW_LABELS.dbErrorTitle} hint={OVERVIEW_LABELS.dbErrorHint} />
      </div>
    );
  }

  const statValues: Record<(typeof OVERVIEW_STAT_CARDS)[number]["key"], number> = {
    techniques: data.techniquesCount,
    posts: data.postsCount,
    media: mediaPage.total,
    pending: data.pendingCount,
  };
  const buckets = buildWeeklyActivityBuckets(data.activityComments, OVERVIEW_ACTIVITY_WEEKS);
  const activityTotal = buckets.reduce((sum, count) => sum + count, 0);

  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-2xl bg-[#101114] px-5 py-6 text-white shadow-sm sm:px-7 sm:py-8">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 grid h-1.5 grid-cols-3">
          <span className="bg-[#cd2e3a]" />
          <span className="bg-white" />
          <span className="bg-[#0047a0]" />
        </div>
        <div aria-hidden="true" className="absolute -left-10 -top-16 size-48 rounded-full bg-[#0047a0]/35 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-20 right-1/3 size-48 rounded-full bg-[#cd2e3a]/30 blur-3xl" />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wide text-white/60">تک یار · مرجع تکواندو</p>
            <h1 className="mt-2 text-3xl font-black leading-tight sm:text-4xl">داشبورد مرجع تکواندو</h1>
            <p className="mt-2 text-sm leading-7 text-white/70">{OVERVIEW_LABELS.description}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
              <span className="rounded-full bg-white/10 px-3 py-1.5">{toFaDigits(data.techniquesCount)} فن منتشرشده</span>
              <span className="rounded-full bg-white/10 px-3 py-1.5">{toFaDigits(data.postsCount)} مقاله منتشرشده</span>
              <span className="rounded-full bg-white/10 px-3 py-1.5">{toFaDigits(mediaPage.total)} رسانه</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild className="h-11 gap-2 rounded-xl bg-[#cd2e3a] px-5 font-black text-white hover:bg-[#b52733]">
              <Link href="/dashboard/techniques/new">
                <Plus className="size-4" aria-hidden="true" />
                {OVERVIEW_LABELS.newTechnique}
              </Link>
            </Button>
            <Button asChild variant="secondary" className="h-11 gap-2 rounded-xl bg-white px-5 font-black text-[#101114] hover:bg-white/90">
              <Link href="/dashboard/posts/new">
                <Plus className="size-4" aria-hidden="true" />
                {OVERVIEW_LABELS.newPost}
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {OVERVIEW_STAT_CARDS.map(({ key, label, icon: Icon, tone, href }) => (
          <li key={key}>
            <StatCard label={label} value={statValues[key]} Icon={Icon} tone={tone} href={href} />
          </li>
        ))}
      </ul>

      <div className="grid gap-4 lg:grid-cols-3 lg:gap-5">
        <DashboardSection
          title={OVERVIEW_LABELS.recentTechniquesTitle}
          description={OVERVIEW_LABELS.recentTechniquesHint}
          Icon={Swords}
          action={
            <Button variant="ghost" asChild className="h-9 gap-1.5 rounded-lg px-2.5 text-[13px] font-bold text-muted-foreground hover:text-foreground">
              <Link href="/dashboard/techniques">
                {OVERVIEW_LABELS.viewAllTechniques}
                <ForwardIcon className="size-3.5" aria-hidden="true" />
              </Link>
            </Button>
          }
        >
          {data.recentTechniques.length === 0 ? (
            <DashboardEmptyState
              title={OVERVIEW_LABELS.emptyTechniques}
              hint={OVERVIEW_LABELS.emptyTechniquesHint}
              icon={<Swords className="size-6" aria-hidden="true" />}
              action={
                <Button asChild className="h-10 gap-2 rounded-lg px-4 text-[13px] font-bold">
                  <Link href="/dashboard/techniques/new">{OVERVIEW_LABELS.newTechnique}</Link>
                </Button>
              }
            />
          ) : (
            <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border">
              {data.recentTechniques.map((technique: (typeof data.recentTechniques)[number]) => (
                <li key={technique.id}>
                  <Link
                    href={`/dashboard/techniques/${technique.id}/edit`}
                    className="group flex items-center justify-between gap-3 px-3 py-3 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-inset"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="truncate text-[13px] font-bold text-foreground group-hover:text-primary">{technique.name}</span>
                        <Badge variant={technique.status === "PUBLISHED" ? "default" : "secondary"}>
                          {technique.status === "PUBLISHED" ? "منتشرشده" : "پیش نویس"}
                        </Badge>
                      </span>
                      <span className="mt-1 block truncate text-[11px] text-muted-foreground">
                        {technique.family.name} · {technique.korean} · {technique.belt}
                      </span>
                    </span>
                    <ForwardIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </DashboardSection>

        <DashboardSection
          title={OVERVIEW_LABELS.recentPostsTitle}
          description={OVERVIEW_LABELS.recentPostsHint}
          Icon={FileText}
          action={
            <Button variant="ghost" asChild className="h-9 gap-1.5 rounded-lg px-2.5 text-[13px] font-bold text-muted-foreground hover:text-foreground">
              <Link href="/dashboard/posts">
                {OVERVIEW_LABELS.viewAllPosts}
                <ForwardIcon className="size-3.5" aria-hidden="true" />
              </Link>
            </Button>
          }
        >
          {data.recentPosts.length === 0 ? (
            <DashboardEmptyState
              title={OVERVIEW_LABELS.emptyPosts}
              hint={OVERVIEW_LABELS.emptyPostsHint}
              icon={<FileText className="size-6" aria-hidden="true" />}
              action={
                <Button asChild className="h-10 gap-2 rounded-lg px-4 text-[13px] font-bold">
                  <Link href="/dashboard/posts/new">{OVERVIEW_LABELS.newPost}</Link>
                </Button>
              }
            />
          ) : (
            <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border">
              {data.recentPosts.map((post: (typeof data.recentPosts)[number]) => (
                <li key={post.slug}>
                  <Link
                    href={`/dashboard/posts/${post.slug}/edit`}
                    className="group flex items-center justify-between gap-3 px-3 py-3 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-inset"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span title={post.title} className="min-w-0 truncate text-[13px] font-bold leading-5 text-foreground group-hover:text-primary">{post.title}</span>
                        <Badge variant={post.status === "PUBLISHED" ? "default" : "secondary"}>
                          {post.status === "PUBLISHED" ? "منتشرشده" : "پیش نویس"}
                        </Badge>
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-4 tabular-nums text-muted-foreground">{formatFaDate(post.createdAt)}</span>
                    </span>
                    <ForwardIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </DashboardSection>

        <div className="space-y-4 lg:space-y-5">
          <DashboardSection title={OVERVIEW_LABELS.systemTitle} description={OVERVIEW_LABELS.systemHint} Icon={Database}>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-3 rounded-xl border border-border bg-background p-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-success-subtle text-success">
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-bold">{OVERVIEW_LABELS.databaseOk}</span>
                  <span className="block text-[11px] text-muted-foreground">Neon PostgreSQL</span>
                </span>
                <span className="size-2 rounded-full bg-success" aria-hidden="true" />
              </li>
              <li className="flex items-center gap-3 rounded-xl border border-border bg-background p-3">
                <span className={mediaPage.failed ? "flex size-9 items-center justify-center rounded-lg bg-destructive/10 text-destructive" : "flex size-9 items-center justify-center rounded-lg bg-info-subtle text-info"}>
                  {mediaPage.failed ? <XCircle className="size-4" aria-hidden="true" /> : <HardDrive className="size-4" aria-hidden="true" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-bold">{mediaPage.failed ? OVERVIEW_LABELS.mediaError : OVERVIEW_LABELS.mediaOk}</span>
                  <span className="block text-[11px] text-muted-foreground">Cloudflare R2 · {toFaDigits(mediaPage.total)} فایل</span>
                </span>
                <span className={mediaPage.failed ? "size-2 rounded-full bg-destructive" : "size-2 rounded-full bg-info"} aria-hidden="true" />
              </li>
            </ul>
          </DashboardSection>

          <Card className="gap-0 overflow-hidden rounded-2xl border-0 bg-[#0047a0] p-5 text-white shadow-none">
            <p className="text-xs font-bold text-white/85">میانبر محتوا</p>
            <h2 className="mt-1 text-lg font-black">فن یا مقاله بعدی را بساز</h2>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button asChild variant="secondary" className="h-10 rounded-xl bg-white font-bold text-[#101114] hover:bg-white/90">
                <Link href="/dashboard/techniques/new">{OVERVIEW_LABELS.newTechnique}</Link>
              </Button>
              <Button asChild variant="secondary" className="h-10 rounded-xl bg-white/15 font-bold text-white hover:bg-white/25">
                <Link href="/dashboard/posts/new">{OVERVIEW_LABELS.newPost}</Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2 lg:gap-5">
        <DashboardSection title={OVERVIEW_LABELS.activityTitle} description={OVERVIEW_LABELS.activityHint} Icon={Activity}>
          <ActivityChart buckets={buckets} total={activityTotal} />
        </DashboardSection>

        <DashboardSection
          title={OVERVIEW_LABELS.pendingTitle}
          description={OVERVIEW_LABELS.pendingHint}
          Icon={MessagesSquare}
          action={
            <Button variant="ghost" asChild className="h-9 gap-1.5 rounded-lg px-2.5 text-[13px] font-bold text-muted-foreground hover:text-foreground">
              <Link href="/dashboard/comments?status=PENDING">
                {OVERVIEW_LABELS.manageComments}
                <ForwardIcon className="size-3.5" aria-hidden="true" />
              </Link>
            </Button>
          }
        >
          {data.pendingComments.length === 0 ? (
            <DashboardEmptyState title={OVERVIEW_LABELS.emptyPending} hint={OVERVIEW_LABELS.emptyPendingHint} />
          ) : (
            <ul className="space-y-2">
              {data.pendingComments.map((comment: (typeof data.pendingComments)[number]) => (
                <li key={comment.id} className="rounded-xl border border-border bg-background p-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-[13px] font-bold leading-5 text-foreground">{comment.author}</span>
                    <StatusBadge tone={resolveCommentTone(comment.status)}>{COMMENT_STATUS_META[comment.status].label}</StatusBadge>
                    <span className="ms-auto flex min-w-0 items-center gap-1 text-[11px] text-muted-foreground">
                      {OVERVIEW_LABELS.onPostSuffix}
                      {comment.post.status === "PUBLISHED" && !comment.post.deletedAt ? (
                        <Link href={`/blog/${comment.post.slug}`} target="_blank" rel="noreferrer" title={comment.post.title} className="max-w-40 truncate rounded-sm font-bold text-primary underline-offset-2 hover:underline">
                          {comment.post.title}
                        </Link>
                      ) : (
                        <span title={comment.post.title} className="max-w-40 truncate font-bold text-muted-foreground">
                          {comment.post.title}
                        </span>
                      )}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-6 text-muted-foreground">{comment.message}</p>
                </li>
              ))}
            </ul>
          )}
        </DashboardSection>
      </div>
    </div>
  );
}
