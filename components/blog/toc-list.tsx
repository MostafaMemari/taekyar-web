"use client";

import { useEffect, useRef } from "react";

import { POST_LABELS } from "@/data/blog/post-config";
import type { TocItem } from "@/lib/blog/post-content";
import { cn, toFaDigits } from "@/lib/utils";

export function visibleTocItems(items: TocItem[]): TocItem[] {
  const main = items.filter((item) => item.level === 2);
  return main.length >= 2 ? main : items.filter((item) => item.level <= 3);
}

export function TocList({ items, activeId }: { items: TocItem[]; activeId: string | null }) {
  const listRef = useRef<HTMLOListElement>(null);
  const visible = visibleTocItems(items);
  let mainIndex = 0;

  useEffect(() => {
    const active = listRef.current?.querySelector<HTMLElement>("[aria-current='true']");
    active?.scrollIntoView({ block: "nearest" });
  }, [activeId]);

  return (
    <nav aria-label={POST_LABELS.tocNavLabel} className="ref-toc-scroll">
      <ol ref={listRef} className="flex flex-col gap-0.5">
        {visible.map((item) => {
          const active = activeId === item.id;
          const number = item.level === 2 ? ++mainIndex : null;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "grid grid-cols-[1.75rem_minmax(0,1fr)] items-start gap-1 rounded-lg px-2 py-1.5 text-[13px] leading-6 transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[var(--blue)]/50",
                  item.level > 2 && "ms-5 text-[12.5px]",
                  active
                    ? "bg-[var(--surface2)] font-extrabold text-[var(--red)] shadow-[inset_3px_0_0_var(--red)]"
                    : "font-medium text-[var(--muted-text)] hover:bg-[var(--surface2)] hover:text-[var(--ink)]",
                )}
              >
                <span aria-hidden="true" className="pt-px text-center text-[12px] font-extrabold tabular-nums text-[var(--muted-text)]">
                  {number ? toFaDigits(number) : "·"}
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
