"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { REFERENCE_HERO } from "@/data/home/reference";
import { TECHNIQUE_RECORDS } from "@/lib/techniques";

function normalize(value: string) {
  return value.trim().toLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک");
}

export function TechniqueSearch() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const needle = normalize(query);
    if (!needle) return [];
    return TECHNIQUE_RECORDS.filter(({ family, item }) =>
      [item.name, item.korean, item.latin, family.name, family.group].some((value) =>
        normalize(value).includes(needle),
      ),
    ).slice(0, 6);
  }, [query]);

  return (
    <div id="technique-search" className="relative scroll-mt-24">
      <label htmlFor="technique-query" className="sr-only">
        {REFERENCE_HERO.searchLabel}
      </label>
      <Search aria-hidden="true" className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-slate-400" />
      <Input
        id="technique-query"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={REFERENCE_HERO.searchPlaceholder}
        className="h-14 rounded-2xl border-slate-200 bg-white ps-12 pe-4 text-[15px] shadow-[0_18px_40px_-24px_rgba(15,23,42,0.35)] focus-visible:ring-[#0047A0]/30"
      />
      {query.trim() ? (
        <div className="absolute inset-x-0 top-[calc(100%+0.5rem)] z-30 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          {results.length > 0 ? (
            <ul>
              {results.map(({ family, item, href }) => (
                <li key={href}>
                  <Link href={href} className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-slate-50">
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-extrabold text-slate-900">{item.name}</span>
                      <span className="mt-0.5 block truncate text-xs text-slate-500">
                        {family.name} · {item.latin} · کمربند {item.belt}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      <Badge variant="outline" className="border-[#0047A0]/25 text-[#0047A0]">{item.korean}</Badge>
                      <ArrowLeft aria-hidden="true" className="size-4 text-[#CD2E3A]" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-4 text-sm leading-7 text-slate-500">{REFERENCE_HERO.emptySearch}</p>
          )}
        </div>
      ) : null}
    </div>
  );
}
