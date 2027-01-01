import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function LoadingLabel({ label }: { label: string }) {
  return (
    <p role="status" className="sr-only">
      {label}
    </p>
  );
}

function Lines({ widths, dark = false }: { widths: string[]; dark?: boolean }) {
  return (
    <>
      {widths.map((width, index) => (
        <Skeleton
          key={index}
          className={cn("h-4", width, dark && "bg-white/15")}
        />
      ))}
    </>
  );
}

export function HeroSkeleton({
  aside = false,
  search = false,
  actions = false,
  chips = false,
  stats = 0,
}: {
  aside?: boolean;
  search?: boolean;
  actions?: boolean;
  chips?: boolean;
  stats?: number;
}) {
  return (
    <div aria-hidden="true" className={cn("ref-hero", aside && "ref-hero-split")}>
      <div className="ref-hero-main">
        <Skeleton className="h-4 w-36 max-w-full bg-white/20" />
        <Skeleton className="mt-4 h-4 w-28 bg-white/20" />
        <Skeleton className="mt-4 h-11 w-72 max-w-full bg-white/20" />
        <div className="mt-4 grid max-w-xl gap-2.5">
          <Lines widths={["w-full", "w-2/3"]} dark />
        </div>
        {stats > 0 ? (
          <div className="ref-stats">
            {Array.from({ length: stats }).map((_, index) => (
              <div key={index}>
                <Skeleton className="h-8 w-14 bg-white/20" />
                <Skeleton className="h-3.5 w-24 bg-white/15" />
              </div>
            ))}
          </div>
        ) : null}
        {search ? (
          <Skeleton className="ref-blog-search-hero h-[58px] w-full rounded-2xl bg-white/15" />
        ) : null}
        {actions ? (
          <div className="ref-actions">
            <Skeleton className="h-11 w-36 rounded-xl bg-white/20" />
            <Skeleton className="h-11 w-32 rounded-xl bg-white/15" />
          </div>
        ) : null}
        {chips ? (
          <div className="ref-chips mt-6">
            {["w-20", "w-20", "w-24", "w-20", "w-20"].map((width, index) => (
              <Skeleton key={index} className={cn("h-[38px] rounded-full bg-white/15", width)} />
            ))}
          </div>
        ) : null}
      </div>
      {aside ? (
        <div className="ref-hero-aside">
          <Skeleton className="aspect-[16/8] w-full rounded-2xl bg-white/15" />
          <Skeleton className="mt-4 h-4 w-24 bg-white/20" />
          <Skeleton className="mt-3 h-6 w-full bg-white/20" />
          <Skeleton className="mt-2 h-6 w-2/3 bg-white/20" />
          <Skeleton className="mt-4 h-4 w-36 bg-white/15" />
        </div>
      ) : null}
    </div>
  );
}

export function SectionHeadSkeleton({ action = false }: { action?: boolean }) {
  return (
    <div aria-hidden="true" className="ref-head">
      <div className="grid gap-2.5">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-8 w-64 max-w-full" />
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>
      {action ? <Skeleton className="h-[38px] w-32 rounded-full" /> : null}
    </div>
  );
}

export function CardSkeleton({
  media = false,
  lines = 3,
  className,
}: {
  media?: boolean;
  lines?: number;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={cn("ref-card overflow-hidden", media && "p-0", className)}>
      {media ? <Skeleton className="aspect-[16/9.5] w-full rounded-none" /> : null}
      <div className={cn("grid gap-2.5", media && "p-5")}>
        {!media ? <Skeleton className="size-11 rounded-2xl" /> : null}
        <Skeleton className="h-6 w-3/4" />
        {Array.from({ length: lines }).map((_, index) => (
          <Skeleton key={index} className={cn("h-4", index === lines - 1 ? "w-2/3" : "w-full")} />
        ))}
        <Skeleton className="mt-2 h-4 w-28" />
      </div>
    </div>
  );
}

export function CardGridSkeleton({
  count = 6,
  gridClassName = "ref-grid",
  media = false,
  lines = 3,
  cardClassName,
}: {
  count?: number;
  gridClassName?: string;
  media?: boolean;
  lines?: number;
  cardClassName?: string;
}) {
  return (
    <div aria-hidden="true" className={gridClassName}>
      {Array.from({ length: count }).map((_, index) => (
        <CardSkeleton key={index} media={media} lines={lines} className={cardClassName} />
      ))}
    </div>
  );
}

export function CtaSkeleton() {
  return (
    <div aria-hidden="true" className="ref-cta">
      <div className="grid min-w-0 flex-1 gap-3">
        <Skeleton className="h-8 w-80 max-w-full bg-white/20" />
        <Skeleton className="h-4 w-full max-w-xl bg-white/15" />
        <Skeleton className="h-4 w-2/3 max-w-md bg-white/15" />
      </div>
      <Skeleton className="h-11 w-36 rounded-xl bg-white/25" />
    </div>
  );
}

export function CategoryCardsSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div aria-hidden="true" className="ref-cat-grid">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="ref-cat-card">
          <div className="ref-cat-head">
            <Skeleton className="ref-cat-icon" />
            <div className="grid min-w-0 flex-1 gap-2">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-3.5 w-20" />
            </div>
          </div>
          <div className="ref-cat-children">
            <Skeleton className="h-7 w-24 rounded-full" />
            <Skeleton className="h-7 w-20 rounded-full" />
          </div>
          <Skeleton className="ref-cat-action h-4 w-28" />
        </div>
      ))}
    </div>
  );
}

export function HomeSkeleton() {
  return (
    <main aria-hidden="true" className="view on">
      <div className="wrap hero">
        <div className="hero-grid">
          <div>
            <Skeleton className="h-4 w-40" />
            <div className="mt-[14px] grid gap-3">
              <Skeleton className="h-[52px] w-full max-w-[560px] max-[920px]:max-w-none" />
              <Skeleton className="h-[52px] w-4/5 max-w-[460px] max-[920px]:w-full max-[920px]:max-w-none" />
            </div>
            <div className="mt-4 grid w-full max-w-[560px] gap-2.5 max-[920px]:max-w-none">
              <Lines widths={["w-full", "w-5/6"]} />
            </div>
            <div className="searchbox mt-[26px]">
              <Skeleton className="h-[62px] w-full rounded-2xl" />
            </div>
            <div className="chips">
              <Skeleton className="h-4 w-16" />
              {["w-24", "w-20", "w-32", "w-28"].map((width, index) => (
                <Skeleton key={index} className={cn("h-[38px] rounded-full", width)} />
              ))}
            </div>
            <div className="stats">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index}>
                  <Skeleton className="h-8 w-14" />
                  <Skeleton className="h-3.5 w-full max-w-28" />
                </div>
              ))}
            </div>
          </div>
          <div className="hero-media">
            <Skeleton className="aspect-[4/3.4] w-full rounded-[26px] max-[920px]:aspect-[4/2.9]" />
            <div className="hero-card">
              <div className="grid gap-2">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-3.5 w-32" />
              </div>
              <Skeleton className="size-[42px] shrink-0 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
      <section>
        <div className="wrap">
          <SectionHeadSkeleton action />
          <div className="belts">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="belt">
                <Skeleton className="h-3.5 w-full rounded" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </div>
          <div className="belt-detail">
            <div className="grid gap-3">
              <Skeleton className="h-7 w-64 max-w-full bg-white/20" />
              <Skeleton className="h-4 w-full max-w-xl bg-white/15" />
              <div className="flex flex-wrap gap-2">
                {["w-20", "w-24", "w-20"].map((width, index) => (
                  <Skeleton key={index} className={cn("h-8 rounded-full bg-white/15", width)} />
                ))}
              </div>
            </div>
            <Skeleton className="h-11 w-40 rounded-xl bg-white/25" />
          </div>
        </div>
      </section>
      <section style={{ paddingTop: "6px" }}>
        <div className="wrap">
          <SectionHeadSkeleton />
          <div className="families">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="family">
                <Skeleton className="h-7 w-4/5" />
                <div className="grid gap-2.5">
                  <Lines widths={["w-full", "w-5/6"]} />
                </div>
                <Skeleton className="mt-auto h-4 w-3/4" />
              </div>
            ))}
          </div>
          <div style={{ height: "26px" }} />
          <div className="featured">
            <div className="txt">
              <Skeleton className="h-4 w-28 bg-white/20" />
              <Skeleton className="mt-4 h-9 w-4/5 bg-white/20" />
              <div className="mt-4 grid gap-2.5">
                <Lines widths={["w-full", "w-full", "w-2/3"]} dark />
              </div>
              <div className="meta">
                {["w-28", "w-32", "w-36"].map((width, index) => (
                  <Skeleton key={index} className={cn("h-8 rounded-full bg-white/15", width)} />
                ))}
              </div>
              <Skeleton className="h-11 w-52 rounded-xl bg-white/25" />
            </div>
            <Skeleton className="h-full min-h-[280px] w-full rounded-none max-[860px]:aspect-[16/9] max-[860px]:min-h-0" />
          </div>
        </div>
      </section>
      <section style={{ paddingTop: "6px" }}>
        <div className="wrap">
          <SectionHeadSkeleton action />
          <div className="articles">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="article">
                <Skeleton className="aspect-[16/9.5] w-full rounded-none max-[920px]:aspect-[16/8]" />
                <div className="body">
                  <Skeleton className="h-3.5 w-20" />
                  <Skeleton className="h-6 w-11/12" />
                  <Skeleton className="h-6 w-2/3" />
                  <div className="grid gap-2.5">
                    <Lines widths={["w-full", "w-5/6"]} />
                  </div>
                  <div className="foot">
                    <Skeleton className="h-3.5 w-24" />
                    <Skeleton className="h-3.5 w-28" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ paddingTop: "6px" }}>
        <div className="wrap">
          <div className="app-band">
            <div>
              <Skeleton className="h-9 w-full max-w-md bg-white/20" />
              <Skeleton className="mt-3 h-9 w-3/5 bg-white/20" />
              <div className="mt-4 grid max-w-xl gap-2.5">
                <Lines widths={["w-full", "w-4/5"]} dark />
              </div>
              <div className="app-feats mt-6">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index}>
                    <Skeleton className="h-5 w-28 bg-white/20" />
                    <Skeleton className="h-3.5 w-full bg-white/15" />
                  </div>
                ))}
              </div>
              <Skeleton className="h-11 w-44 rounded-xl bg-white/25" />
            </div>
            <div className="phone">
              <Skeleton className="aspect-[560/1103] w-full rounded-[31px] bg-white/15" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function TechniqueToolbarSkeleton() {
  return (
    <div aria-hidden="true" className="ref-toolbar technique-toolbar">
      <Skeleton className="h-[58px] w-full rounded-2xl" />
      <div className="technique-filter-grid">
        <Skeleton className="h-[52px] w-full rounded-xl" />
        <Skeleton className="h-[52px] w-full rounded-xl" />
      </div>
      <div className="technique-result-row">
        <Skeleton className="h-4 w-32" />
      </div>
    </div>
  );
}

export function TechniquesSkeleton() {
  return (
    <div className="wrap ref-page">
      <HeroSkeleton aside stats={3} chips />
      <SectionHeadSkeleton />
      <CardGridSkeleton count={5} gridClassName="ref-grid-2" lines={2} cardClassName="min-h-[188px]" />
      <div className="ref-section">
        <SectionHeadSkeleton />
        <TechniqueToolbarSkeleton />
        <CardGridSkeleton count={6} lines={2} />
      </div>
      <Skeleton aria-hidden="true" className="ref-note h-[118px]" />
      <CtaSkeleton />
    </div>
  );
}

export function FamilySkeleton() {
  return (
    <div className="wrap ref-page">
      <HeroSkeleton aside stats={3} chips />
      <SectionHeadSkeleton />
      <TechniqueToolbarSkeleton />
      <CardGridSkeleton count={6} lines={2} />
      <div aria-hidden="true" className="ref-pager">
        <Skeleton className="h-[92px] rounded-[20px]" />
        <Skeleton className="h-[92px] rounded-[20px]" />
      </div>
      <CtaSkeleton />
    </div>
  );
}

export function TechniqueSkeleton() {
  return (
    <main aria-hidden="true" className="view on">
      <div className="wrap">
        <div className="crumbs">
          <Skeleton className="h-4 w-72 max-w-full" />
        </div>
        <div className="tech-hero">
          <div className="tech-hero-text">
            <div className="tech-head">
              <div className="grid gap-3">
                <Skeleton className="h-4 w-44 max-w-full" />
                <Skeleton className="h-12 w-64 max-w-full" />
                <Skeleton className="h-5 w-52 max-w-full" />
              </div>
              <div className="meta-chips">
                {Array.from({ length: 3 }).map((_, index) => (
                  <Skeleton key={index} className="h-10 w-36 max-w-full rounded-full" />
                ))}
              </div>
            </div>
            <div className="grid w-full gap-2.5 pb-6">
              <Lines widths={["w-full", "w-full", "w-3/5"]} />
            </div>
          </div>
        </div>
        <div className="phases">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-[86px] rounded-2xl" />
          ))}
        </div>
        <Skeleton className="phase-note h-[72px]" />
        <div className="tech-grid">
          <div className="grid gap-5">
            <CardSkeleton lines={6} />
            <CardSkeleton lines={5} />
            <CardSkeleton lines={4} />
          </div>
          <aside className="grid content-start gap-5">
            <CardSkeleton lines={5} />
            <CardSkeleton lines={4} />
            <CardSkeleton lines={4} />
          </aside>
        </div>
        <Skeleton className="h-[92px] rounded-[22px] max-[760px]:h-[132px]" />
      </div>
    </main>
  );
}

export function AboutSkeleton() {
  return (
    <div className="wrap ref-page">
      <HeroSkeleton aside />
      <CardGridSkeleton count={4} gridClassName="ref-grid-4" lines={1} />
      <div className="ref-section">
        <CardGridSkeleton count={2} gridClassName="ref-grid-2" lines={5} />
      </div>
      <div className="ref-section">
        <SectionHeadSkeleton />
        <CardGridSkeleton count={4} gridClassName="ref-grid-4" lines={3} />
      </div>
      <CtaSkeleton />
    </div>
  );
}

export function ContactSkeleton() {
  return (
    <div className="wrap ref-page">
      <div aria-hidden="true" className="ref-hero ref-hero-split">
        <div className="ref-hero-main">
          <Skeleton className="h-4 w-36 max-w-full bg-white/20" />
          <Skeleton className="mt-4 h-4 w-28 bg-white/20" />
          <Skeleton className="mt-4 h-11 w-72 max-w-full bg-white/20" />
          <div className="mt-4 grid max-w-xl gap-2.5">
            <Lines widths={["w-full", "w-2/3"]} dark />
          </div>
        </div>
        <div className="ref-hero-aside contact-channels">
          <Skeleton className="h-4 w-28 bg-white/20" />
          <div className="contact-channel-list">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-[62px] rounded-2xl bg-white/15" />
            ))}
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="contact-layout">
        <div className="contact-panel">
          <div className="contact-panel-head">
            <Skeleton className="size-12 rounded-2xl" />
            <div className="grid flex-1 gap-2.5">
              <Skeleton className="h-7 w-40" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
          <div className="contact-form">
            <div className="contact-form-row">
              <Skeleton className="h-[52px] rounded-xl" />
              <Skeleton className="h-[52px] rounded-xl" />
            </div>
            <Skeleton className="h-[52px] rounded-xl" />
            <Skeleton className="h-[150px] rounded-xl" />
            <Skeleton className="h-[52px] w-48 rounded-xl" />
          </div>
        </div>
        <div className="contact-panel">
          <Skeleton className="h-7 w-44" />
          <div className="mt-5 grid gap-5">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="flex gap-3">
                <Skeleton className="size-[42px] shrink-0 rounded-xl" />
                <div className="grid flex-1 gap-2.5">
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                </div>
              </div>
            ))}
          </div>
          <Skeleton className="mt-6 h-[50px] w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function CollabSkeleton() {
  return (
    <div className="wrap ref-page">
      <HeroSkeleton aside />
      <CardGridSkeleton count={3} lines={5} />
      <div className="ref-section">
        <SectionHeadSkeleton />
        <CardGridSkeleton count={3} lines={2} />
      </div>
      <CtaSkeleton />
    </div>
  );
}

export function FaqSkeleton() {
  return (
    <div className="wrap ref-page">
      <HeroSkeleton aside />
      <div className="mx-auto w-full max-w-4xl">
        <SectionHeadSkeleton />
        <div aria-hidden="true" className="grid gap-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-[68px] rounded-2xl" />
          ))}
        </div>
      </div>
      <CtaSkeleton />
    </div>
  );
}

export function DbPageSkeleton() {
  return (
    <div className="wrap ref-page">
      <div className="mx-auto max-w-3xl">
        <Skeleton aria-hidden="true" className="h-4 w-44" />
        <Skeleton aria-hidden="true" className="mt-5 h-11 w-2/3" />
        <Skeleton aria-hidden="true" className="mt-4 h-4 w-56" />
        <Skeleton aria-hidden="true" className="ref-cover aspect-[16/8.4] w-full" />
        <div aria-hidden="true" className="ref-card mt-7 grid gap-3">
          <Lines widths={["w-full", "w-full", "w-11/12", "w-full", "w-4/5", "w-full", "w-3/5"]} />
        </div>
      </div>
    </div>
  );
}

export function BeltsSkeleton() {
  return (
    <div className="wrap ref-page">
      <HeroSkeleton aside stats={3} />
      <div aria-hidden="true" className="belt-page-grid">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="ref-card belt-page-card">
            <Skeleton className="belt-page-strap" />
            <div className="belt-page-head">
              <Skeleton className="h-7 w-32" />
              <Skeleton className="h-8 w-20 rounded-full" />
            </div>
            <Skeleton className="h-5 w-24" />
            <div className="grid gap-2.5">
              <Lines widths={["w-full", "w-full", "w-2/3"]} />
            </div>
            <div className="ref-chips">
              <Skeleton className="h-8 w-20 rounded-full" />
              <Skeleton className="h-8 w-24 rounded-full" />
            </div>
            <Skeleton className="belt-page-action h-5 w-36" />
          </div>
        ))}
      </div>
      <Skeleton aria-hidden="true" className="ref-note h-[118px]" />
      <CtaSkeleton />
    </div>
  );
}

export function AppSkeleton() {
  return (
    <div className="wrap ref-page">
      <HeroSkeleton aside actions />
      <section aria-hidden="true">
        <SectionHeadSkeleton />
        <div className="ref-grid-2 app-feature-grid">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="ref-card app-feature-card">
              <div className="ref-card-head">
                <Skeleton className="app-feature-icon" />
                <Skeleton className="h-7 w-2/5" />
              </div>
              <div className="grid gap-2.5">
                <Lines widths={["w-full", "w-4/5"]} />
              </div>
            </div>
          ))}
        </div>
      </section>
      <section aria-hidden="true" className="ref-section">
        <SectionHeadSkeleton />
        <div className="app-step-grid">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="ref-card app-step-card">
              <div className="ref-card-head">
                <Skeleton className="size-10 shrink-0 rounded-full" />
                <Skeleton className="h-7 w-3/5" />
              </div>
              <div className="grid gap-2.5">
                <Lines widths={["w-full", "w-2/3"]} />
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaSkeleton />
    </div>
  );
}
