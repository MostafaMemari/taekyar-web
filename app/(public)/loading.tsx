export default function PublicLoading() {
  return (
    <div className="wrap ref-page" role="status" aria-label="در حال بارگذاری">
      <div className="animate-pulse space-y-5">
        <div className="h-5 w-32 rounded-full bg-[var(--surface2)]" />
        <div className="h-12 w-full max-w-2xl rounded-2xl bg-[var(--surface2)]" />
        <div className="h-6 w-full max-w-xl rounded-full bg-[var(--surface2)]" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-44 rounded-3xl bg-[var(--surface2)]" />
          ))}
        </div>
      </div>
      <span className="sr-only">در حال بارگذاری…</span>
    </div>
  );
}
