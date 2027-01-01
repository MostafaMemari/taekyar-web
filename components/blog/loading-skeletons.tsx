import { Skeleton } from "@/components/ui/skeleton";

export function LoadingStatus({ label }: { label: string }) {
  return (
    <p role="status" className="sr-only">
      {label}
    </p>
  );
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

function ArchiveSkeleton() {
  return (
    <div className="wrap ref-page">
      <div aria-hidden="true" className="mb-7 rounded-[28px] bg-[var(--black-band)] p-7 sm:p-11">
        <Skeleton className="h-4 w-28 bg-white/20" />
        <Skeleton className="mt-4 h-11 w-56 max-w-full bg-white/20" />
        <Skeleton className="mt-4 h-4 w-full max-w-xl bg-white/15" />
        <Skeleton className="mt-2.5 h-4 w-2/3 max-w-md bg-white/15" />
        <div className="mt-7 flex gap-8">
          <Skeleton className="h-9 w-20 bg-white/20" />
          <Skeleton className="h-9 w-20 bg-white/20" />
        </div>
        <Skeleton className="mt-7 h-14 w-full max-w-xl rounded-2xl bg-white/15" />
      </div>
      <div aria-hidden="true" className="ref-toolbar">
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-9 w-24 rounded-full" />
          <Skeleton className="h-9 w-28 rounded-full" />
          <Skeleton className="h-9 w-24 rounded-full" />
          <Skeleton className="h-9 w-32 rounded-full" />
        </div>
        <Skeleton className="h-4 w-32" />
      </div>
      <PostGridSkeleton />
    </div>
  );
}

export function BlogIndexSkeleton() {
  return (
    <>
      <LoadingStatus label="در حال بارگذاری مجله…" />
      <ArchiveSkeleton />
    </>
  );
}

export function TaxonomyLoadingSkeleton({ label }: { label: string }) {
  return (
    <>
      <LoadingStatus label={label} />
      <ArchiveSkeleton />
    </>
  );
}
