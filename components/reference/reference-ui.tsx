import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ReferenceCrumb {
  name: string;
  path?: string;
}

export function ReferenceCrumbs({ items }: { items: ReferenceCrumb[] }) {
  return (
    <nav aria-label="مسیر صفحه" className="ref-crumbs">
      {items.map((item, index) => (
        <span key={`${item.name}-${index}`} className="inline-flex items-center gap-2">
          {index > 0 ? <ChevronLeft aria-hidden="true" className="size-4 opacity-50" /> : null}
          {item.path && index < items.length - 1 ? (
            <Link href={item.path}>{item.name}</Link>
          ) : (
            <span aria-current={index === items.length - 1 ? "page" : undefined}>{item.name}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function ReferenceHero({
  eyebrow,
  title,
  description,
  korean,
  crumbs,
  stats,
  aside,
  image,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  korean?: string;
  crumbs?: ReferenceCrumb[];
  stats?: Array<{ value: string; label: string }>;
  aside?: React.ReactNode;
  image?: { src: string; alt: string };
  children?: React.ReactNode;
}) {
  return (
    <header className={cn("ref-hero", (aside || image) && "ref-hero-split")}>
      {korean && !aside && !image ? <span aria-hidden="true" className="ref-hero-kr">{korean}</span> : null}
      <div className="ref-hero-main">
        {crumbs ? <ReferenceCrumbs items={crumbs} /> : null}
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {description ? <p>{description}</p> : null}
        {stats && stats.length > 0 ? (
          <dl className="ref-stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dd><b>{stat.value}</b></dd>
                <dd><span>{stat.label}</span></dd>
              </div>
            ))}
          </dl>
        ) : null}
        {children}
      </div>
      {aside ?? (image ? (
        <figure className="ref-hero-media">
          <Image src={image.src} alt={image.alt} width={960} height={640} priority />
        </figure>
      ) : null)}
    </header>
  );
}

export function ReferenceName({
  name,
  korean,
  as: Heading = "h3",
}: {
  name: string;
  korean?: string;
  as?: "h2" | "h3";
}) {
  return (
    <span className="ref-name">
      <Heading>{name}</Heading>
      {korean ? (
        <span className="ref-kr-small" dir="ltr" aria-hidden="true">
          {korean}
        </span>
      ) : null}
    </span>
  );
}

export function ReferenceSectionHead({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="ref-head">
      <div>
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function ReferenceChip({
  href,
  active,
  children,
}: {
  href: string;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} aria-current={active ? "page" : undefined} className={cn("ref-tag", active && "ref-tag-active")}>
      {children}
    </Link>
  );
}

export function ReferenceEmpty({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="ref-empty">
      <b>{title}</b>
      <p>{description}</p>
      {action ? <div className="ref-actions justify-center">{action}</div> : null}
    </div>
  );
}

export function ReferenceCta({
  title,
  description,
  actionLabel,
  actionHref,
}: {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
}) {
  return (
    <section className="ref-cta">
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <Link href={actionHref} className="btn">{actionLabel}</Link>
    </section>
  );
}
