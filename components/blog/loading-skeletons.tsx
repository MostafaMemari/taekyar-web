import {
  CategoryCardsSkeleton,
  CtaSkeleton,
  HeroSkeleton,
  LoadingLabel,
  SectionHeadSkeleton,
} from "@/components/reference/public-skeletons";
import { Skeleton } from "@/components/ui/skeleton";
import { POST_LAYOUT } from "@/data/blog/post-config";
import { cn } from "@/lib/utils";

export function LoadingStatus({ label }: { label: string }) {
  return <LoadingLabel label={label} />;
}

export function PostCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[var(--line)] bg-[var(--surface)]"
    >
      <Skeleton className="aspect-[16/8] w-full rounded-none min-[921px]:aspect-[16/9.5]" />
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <Skeleton className="h-3.5 w-20" />
        <Skeleton className="h-5 w-11/12" />
        <Skeleton className="h-5 w-2/3" />
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-5/6" />
        <div className="mt-auto flex items-center justify-between pt-3">
          <Skeleton className="h-3.5 w-24" />
          <Skeleton className="h-3.5 w-20" />
        </div>
      </div>
    </div>
  );
}

export function PostGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div aria-hidden="true" className="ref-grid">
      {Array.from({ length: count }).map((_, index) => (
        <PostCardSkeleton key={index} />
      ))}
    </div>
  );
}

function ArchiveToolbarSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="ref-toolbar ref-archive-toolbar">
        <div className="flex flex-nowrap gap-2 overflow-hidden pb-0.5">
          {["w-28", "w-32", "w-36", "w-28", "w-24"].map((width, index) => (
            <Skeleton key={index} className={`h-[38px] flex-none rounded-full ${width}`} />
          ))}
        </div>
      </div>
      <Skeleton className="mx-1 mb-4 h-3 w-32" />
    </div>
  );
}

export function BlogIndexSkeleton() {
  return (
    <>
      <LoadingStatus label="در حال بارگذاری مجله…" />
      <div className="wrap ref-page">
        <HeroSkeleton aside search actions stats={2} />
        <SectionHeadSkeleton />
        <ArchiveToolbarSkeleton />
        <PostGridSkeleton />
        <section className="ref-section">
          <SectionHeadSkeleton />
          <CategoryCardsSkeleton />
        </section>
        <CtaSkeleton />
      </div>
    </>
  );
}

export function TaxonomyLoadingSkeleton({ label }: { label: string }) {
  return (
    <>
      <LoadingStatus label={label} />
      <div className="wrap ref-page">
        <HeroSkeleton aside search stats={1} />
        <ArchiveToolbarSkeleton />
        <PostGridSkeleton />
        <section className="ref-section">
          <SectionHeadSkeleton />
          <CategoryCardsSkeleton count={4} />
        </section>
        <CtaSkeleton />
      </div>
    </>
  );
}

export function PostLoadingSkeleton() {
  return (
    <div className="wrap ref-page">
      <LoadingStatus label="در حال بارگذاری مقاله…" />
      <div aria-hidden="true">
        <div className="ref-article-head">
          <Skeleton className="mx-auto h-4 w-48 max-w-full" />
          <div className="mt-5 flex justify-center gap-2">
            <Skeleton className="h-9 w-24 rounded-full" />
            <Skeleton className="h-9 w-28 rounded-full" />
          </div>
          <Skeleton className="mx-auto mt-6 h-10 w-full max-w-2xl" />
          <Skeleton className="mx-auto mt-3 h-10 w-2/3 max-w-xl" />
          <Skeleton className="mx-auto mt-6 h-4 w-full max-w-xl" />
          <Skeleton className="mx-auto mt-2.5 h-4 w-1/2 max-w-md" />
          <Skeleton className="mx-auto mt-6 h-4 w-64 max-w-full" />
        </div>

        <Skeleton className="ref-cover aspect-[3/2] w-full" />

        <div className={cn("mt-10 grid gap-8 lg:gap-x-10", POST_LAYOUT.postColumns)}>
          <div className="ref-card grid min-w-0 gap-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-11/12" />
            <Skeleton className="mt-4 h-6 w-1/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="mt-4 h-24 w-full rounded-2xl" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/5" />
          </div>
          <div className="ref-card ref-toc-card hidden min-w-0 lg:grid">
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/6" />
          </div>
        </div>

        <section className="ref-section">
          <SectionHeadSkeleton />
          <PostGridSkeleton count={3} />
        </section>

        <CtaSkeleton />
      </div>
    </div>
  );
}
