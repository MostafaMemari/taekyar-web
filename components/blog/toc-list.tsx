import { POST_LABELS } from "@/data/blog/post-config";
import type { TocItem } from "@/lib/blog/post-content";
import { cn, toFaDigits } from "@/lib/utils";

export function TocList({ items, activeId }: { items: TocItem[]; activeId: string | null }) {
  return (
    <nav aria-label={POST_LABELS.tocNavLabel}>
      <ol className="flex flex-col gap-1">
        {items.map((item, index) => {
          const active = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "flex min-h-11 items-start gap-2.5 rounded-xl px-2.5 py-2 text-[13px] leading-6 transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--blue)]/50",
                  item.level >= 4 && "ms-6",
                  item.level === 3 && "ms-3",
                  active
                    ? "bg-[var(--surface2)] font-extrabold text-[var(--red)]"
                    : "font-medium text-[var(--muted-text)] hover:bg-[var(--surface2)] hover:text-[var(--ink)]",
                )}
              >
                <span aria-hidden="true" className="ref-meta mt-0.5 shrink-0">
                  {toFaDigits(index + 1)}.
                </span>
                <span className="min-w-0">{item.text}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
