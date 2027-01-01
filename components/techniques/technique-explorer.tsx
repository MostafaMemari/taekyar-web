"use client";

import { useId, useMemo, useState } from "react";
import { Search, X } from "lucide-react";

import { ReferenceEmpty } from "@/components/reference/reference-ui";
import { TechniqueCard, type TechniqueCardItem } from "@/components/techniques/technique-card";
import { TECHNIQUE_EXPLORER_TEXT } from "@/data/techniques";
import { cn, toFaDigits } from "@/lib/utils";

const BELT_ORDER = [
  "سفید",
  "زرد",
  "سبز",
  "آبی",
  "قرمز",
  "مشکی",
  "مشکی دان ۱",
  "مشکی دان ۲",
  "مشکی دان ۳",
  "مشکی دان ۴",
  "مشکی دان ۵",
  "مشکی دان ۶",
  "مشکی دان ۷",
  "مشکی دان ۸",
  "مشکی دان ۹",
];

const LEVEL_ORDER = ["مبتدی", "متوسط", "پیشرفته"];

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\u200c\u200d]/g, "")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/\s+/g, " ")
    .trim();
}

function orderedValues(values: string[], order: string[]): string[] {
  const unique = Array.from(new Set(values.filter(Boolean)));
  return unique.sort((first, second) => {
    const firstIndex = order.indexOf(first);
    const secondIndex = order.indexOf(second);
    if (firstIndex === -1 && secondIndex === -1) return first.localeCompare(second, "fa");
    if (firstIndex === -1) return 1;
    if (secondIndex === -1) return -1;
    return firstIndex - secondIndex;
  });
}

function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string | null;
  onChange: (value: string | null) => void;
}) {
  if (options.length < 2) return null;

  return (
    <div className="ref-filter-row" role="group" aria-label={label}>
      <span className="ref-filter-label">{label}</span>
      <button
        type="button"
        aria-pressed={value === null}
        onClick={() => onChange(null)}
        className={cn("ref-tag", value === null && "ref-tag-active")}
      >
        {TECHNIQUE_EXPLORER_TEXT.allLabel}
      </button>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(value === option ? null : option)}
          className={cn("ref-tag", value === option && "ref-tag-active")}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export function TechniqueExplorer({
  entries,
  searchPlaceholder,
  showFamily = false,
  showFilters = false,
  requireQuery = false,
  initialQuery = "",
  initialBelt = null,
}: {
  entries: TechniqueCardItem[];
  searchPlaceholder: string;
  showFamily?: boolean;
  showFilters?: boolean;
  requireQuery?: boolean;
  initialQuery?: string;
  initialBelt?: string | null;
}) {
  const searchId = useId();
  const [query, setQuery] = useState(initialQuery);
  const [belt, setBelt] = useState<string | null>(initialBelt);
  const [level, setLevel] = useState<string | null>(null);

  const belts = useMemo(
    () => orderedValues(entries.map((entry) => entry.item.belt), BELT_ORDER),
    [entries],
  );
  const levels = useMemo(
    () => orderedValues(entries.map((entry) => entry.item.level), LEVEL_ORDER),
    [entries],
  );

  const normalizedQuery = normalize(query);
  const waitingForQuery = requireQuery && normalizedQuery.length === 0;
  const hasActiveFilter = normalizedQuery.length > 0 || belt !== null || level !== null;

  const results = useMemo(() => {
    if (waitingForQuery) return [];
    return entries.filter((entry) => {
      if (belt !== null && !normalize(entry.item.belt).includes(normalize(belt))) return false;
      if (level !== null && entry.item.level !== level) return false;
      if (normalizedQuery.length === 0) return true;
      const haystack = normalize(
        [
          entry.item.name,
          entry.item.korean,
          entry.item.latin,
          entry.item.belt,
          entry.item.level,
          entry.item.hint,
          entry.item.uses.join(" "),
          entry.familyName,
          entry.familyGroup,
        ].join(" "),
      );
      return normalizedQuery.split(" ").every((word) => haystack.includes(word));
    });
  }, [belt, entries, level, normalizedQuery, waitingForQuery]);

  function reset() {
    setQuery("");
    setBelt(null);
    setLevel(null);
  }

  return (
    <div>
      <div className="ref-toolbar">
        <div className="ref-search">
          <Search aria-hidden="true" className="size-5 shrink-0 opacity-60" />
          <label htmlFor={searchId} className="sr-only">
            {TECHNIQUE_EXPLORER_TEXT.searchLabel}
          </label>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={searchPlaceholder}
            autoComplete="off"
          />
          {query.length > 0 ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={TECHNIQUE_EXPLORER_TEXT.clearSearchLabel}
              className="flex size-10 shrink-0 items-center justify-center rounded-full"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          ) : null}
        </div>
        {showFilters ? (
          <>
            <FilterRow
              label={TECHNIQUE_EXPLORER_TEXT.beltLabel}
              options={belts}
              value={belt}
              onChange={setBelt}
            />
            <FilterRow
              label={TECHNIQUE_EXPLORER_TEXT.levelLabel}
              options={levels}
              value={level}
              onChange={setLevel}
            />
          </>
        ) : null}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="ref-meta m-0">
            {waitingForQuery
              ? `${toFaDigits(entries.length)} ${TECHNIQUE_EXPLORER_TEXT.searchableCountLabel}`
              : `${toFaDigits(results.length)} ${TECHNIQUE_EXPLORER_TEXT.resultCountLabel}`}
          </p>
          {hasActiveFilter ? (
            <button type="button" onClick={reset} className="ref-tag">
              {TECHNIQUE_EXPLORER_TEXT.resetLabel}
            </button>
          ) : null}
        </div>
      </div>

      {waitingForQuery ? (
        <ReferenceEmpty
          title={TECHNIQUE_EXPLORER_TEXT.waitingTitle}
          description={TECHNIQUE_EXPLORER_TEXT.waitingDescription}
        />
      ) : results.length === 0 ? (
        <ReferenceEmpty
          title={TECHNIQUE_EXPLORER_TEXT.emptyTitle}
          description={TECHNIQUE_EXPLORER_TEXT.emptyDescription}
          action={
            <button type="button" onClick={reset} className="btn btn-ink">
              {TECHNIQUE_EXPLORER_TEXT.resetLabel}
            </button>
          }
        />
      ) : (
        <ul className="ref-grid m-0 list-none p-0">
          {results.map((entry) => (
            <li key={`${entry.familySlug}/${entry.item.slug}`} className="min-w-0">
              <TechniqueCard entry={entry} showFamily={showFamily} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
