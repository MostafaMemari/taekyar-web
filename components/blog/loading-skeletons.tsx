import {
  CategoryCardsSkeleton,
  CtaSkeleton,
  HeroSkeleton,
  LoadingLabel,
  SectionHeadSkeleton,
} from "@/components/reference/public-skeletons";
import { Skeleton } from "@/components/ui/skeleton";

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
    <div aria-hidden="true" className="ref-toolbar">
      <div className="flex flex-wrap gap-2">
        {["w-28", "w-32", "w-36", "w-28", "w-24"].map((width, index) => (
          <Skeleton key={index} className={`h-[38px] rounded-full ${width}`} />
        ))}
      </div>
      <Skeleton className="h-4 w-40" />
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
