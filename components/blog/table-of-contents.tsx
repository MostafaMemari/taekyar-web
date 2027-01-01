"use client";

import { List } from "lucide-react";

import { TocList, visibleTocItems } from "@/components/blog/toc-list";
import { POST_LABELS } from "@/data/blog/post-config";
import { useActiveHeading } from "@/hooks/use-active-heading";
import type { TocItem } from "@/lib/blog/post-content";
import { toFaDigits } from "@/lib/utils";

export function TableOfContents({ items }: { items: TocItem[] }) {
  const visible = visibleTocItems(items);
  const activeId = useActiveHeading(visible.map((item) => item.id));

  if (visible.length === 0) return null;

  return (
    <div className="ref-card ref-toc-card">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] pb-2">
        <span className="inline-flex items-center gap-2 text-sm font-extrabold">
          <List aria-hidden="true" className="size-4 text-[var(--red)]" />
          {POST_LABELS.tocTitle}
        </span>
        <span className="ref-meta">
          {toFaDigits(visible.length)} {POST_LABELS.tocSectionsSuffix}
        </span>
      </div>
      <TocList items={items} activeId={activeId} />
    </div>
  );
}
