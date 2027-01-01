"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { ABOUT_MOTTO_CARD } from "@/data/about";
import { cn, toFaDigits } from "@/lib/utils";

const NAV_BUTTON =
  "flex size-10 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--muted-text)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

export function MottoCard() {
  const { quotes, navLabels } = ABOUT_MOTTO_CARD;
  const [active, setActive] = useState(0);
  const count = quotes.length;
  const current = quotes[active];
  const moveTo = (step: number) => setActive((previous) => (previous + step + count) % count);

  return (
    <figure className="ref-card m-0">
      <span aria-hidden="true" className="ref-kr text-[var(--red)]">«</span>
      <div aria-live="polite" className="grid">
        {quotes.map((item, index) => (
          <blockquote
            key={item.quote}
            aria-hidden={index !== active}
            className={cn(
              "m-0 [grid-area:1/1] text-balance text-lg font-extrabold leading-9 transition-all duration-300 ease-out motion-reduce:transition-none",
              index === active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-1.5 opacity-0",
            )}
          >
            {item.quote}
          </blockquote>
        ))}
      </div>
      <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-3 border-t border-[var(--line)] pt-4">
        <span className="ref-meta">{current.author}</span>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => moveTo(-1)} aria-label={navLabels.prev} className={NAV_BUTTON}>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
          <span className="min-w-9 text-center text-xs font-bold tabular-nums text-[var(--muted-text)]" aria-hidden="true">
            {toFaDigits(active + 1)} / {toFaDigits(count)}
          </span>
          <button type="button" onClick={() => moveTo(1)} aria-label={navLabels.next} className={NAV_BUTTON}>
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
