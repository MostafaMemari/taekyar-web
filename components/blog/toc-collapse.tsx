"use client";

import { ChevronDown, ListTree } from "lucide-react";

import { TocList, visibleTocItems } from "@/components/blog/toc-list";
import { POST_LABELS } from "@/data/blog/post-config";
import { useActiveHeading } from "@/hooks/use-active-heading";
import type { TocItem } from "@/lib/blog/post-content";
import { toFaDigits } from "@/lib/utils";

export function TocCollapse({ items }: { items: TocItem[] }) {
  const visible = visibleTocItems(items);
  const activeId = useActiveHeading(visible.map((item) => item.id));

  if (visible.length === 0) return null;

  return (
    <details className="ref-card ref-toc-card group mb-5 lg:hidden">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2.5 [&::-webkit-details-marker]:hidden">
        <ListTree aria-hidden="true" className="size-4 shrink-0 text-[var(--red)]" />
        <span className="text-sm font-extrabold">{POST_LABELS.tocMobileTitle}</span>
        <span className="ref-meta rounded-full bg-[var(--surface2)] px-2 py-0.5">
          {toFaDigits(visible.length)}
        </span>
        <ChevronDown
          aria-hidden="true"
          className="ms-auto size-4 shrink-0 text-[var(--muted-text)] transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
        />
      </summary>
      <div className="border-t border-[var(--line)] pt-2">
        <TocList items={items} activeId={activeId} />
      </div>
    </details>
  );
}
