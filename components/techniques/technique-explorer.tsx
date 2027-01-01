"use client";

import { useId, useMemo, useState } from "react";
import { Search, X } from "lucide-react";

import { ReferenceEmpty } from "@/components/reference/reference-ui";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TechniqueCard, type TechniqueCardItem } from "@/components/techniques/technique-card";
import { TECHNIQUE_EXPLORER_TEXT } from "@/data/techniques";
import { useTechniqueFilterStore } from "@/lib/stores/technique-filter-store";
import { toFaDigits } from "@/lib/utils";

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

function shortBeltLabel(value: string): string {
  const dan = value.match(/مشکی دان [۰-۹0-9]+/);
  if (dan) return dan[0];
  return BELT_ORDER.find((belt) => value.includes(belt)) ?? value;
}

function FilterSelect({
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
  const selectId = useId();
  if (options.length < 2) return null;

  return (
    <div className="ref-filter-select">
      <span id={`${selectId}-label`}>{label}</span>
      <Select
        dir="rtl"
        value={value ?? "__all__"}
        onValueChange={(nextValue) => onChange(nextValue === "__all__" ? null : nextValue)}
      >
        <SelectTrigger
          id={selectId}
          aria-labelledby={`${selectId}-label`}
          className="ref-filter-trigger"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent dir="rtl" position="popper">
          <SelectItem value="__all__">{TECHNIQUE_EXPLORER_TEXT.allLabel}</SelectItem>
          {options.map((option) => (
            <SelectItem key={option} value={option}>{option}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function TechniqueExplorer({
  entries,
  searchPlaceholder,
  showFilters = false,
  requireQuery = false,
  initialQuery = "",
  initialBelt = null,
  scope = "all",
}: {
  entries: TechniqueCardItem[];
  searchPlaceholder: string;
  showFilters?: boolean;
  requireQuery?: boolean;
  initialQuery?: string;
  initialBelt?: string | null;
  scope?: string;
}) {
  const searchId = useId();
  const setStoredFilter = useTechniqueFilterStore((state) => state.setFilter);
  const resetStoredFilter = useTechniqueFilterStore((state) => state.resetFilter);
  const [query, setQueryState] = useState(() =>
    initialQuery || useTechniqueFilterStore.getState().filtersByScope[scope]?.query || "",
  );
  const [belt, setBeltState] = useState<string | null>(() =>
    initialBelt
      ? shortBeltLabel(initialBelt)
      : useTechniqueFilterStore.getState().filtersByScope[scope]?.belt ?? null,
  );
  const [level, setLevelState] = useState<string | null>(
    () => useTechniqueFilterStore.getState().filtersByScope[scope]?.level ?? null,
  );

  const [previousInitialBelt, setPreviousInitialBelt] = useState(initialBelt);
  if (previousInitialBelt !== initialBelt) {
    setPreviousInitialBelt(initialBelt);
    setBeltState(initialBelt ? shortBeltLabel(initialBelt) : null);
  }

  function setQuery(nextQuery: string) {
    setQueryState(nextQuery);
    setStoredFilter(scope, { query: nextQuery, belt, level });
  }

  function setBelt(nextBelt: string | null) {
    setBeltState(nextBelt);
    setStoredFilter(scope, { query, belt: nextBelt, level });
  }

  function setLevel(nextLevel: string | null) {
    setLevelState(nextLevel);
    setStoredFilter(scope, { query, belt, level: nextLevel });
  }

  const belts = useMemo(
    () => orderedValues(entries.map((entry) => shortBeltLabel(entry.item.belt)), BELT_ORDER),
    [entries],
  );
  const levels = useMemo(
    () => orderedValues(entries.map((entry) => entry.item.level), LEVEL_ORDER),
    [entries],
  );

  const normalizedQuery = normalize(query);
  const waitingForQuery = requireQuery && normalizedQuery.length === 0 && belt === null && level === null;
  const hasActiveFilter = normalizedQuery.length > 0 || belt !== null || level !== null;

  const results = useMemo(() => {
    if (waitingForQuery) return [];
    return entries.filter((entry) => {
      if (belt !== null && shortBeltLabel(entry.item.belt) !== belt) return false;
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
    setQueryState("");
    setBeltState(null);
    setLevelState(null);
    resetStoredFilter(scope);
  }

  return (
    <div>
      <div className="ref-toolbar technique-toolbar">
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
          <div className="technique-filter-grid">
            <FilterSelect
              label={TECHNIQUE_EXPLORER_TEXT.beltLabel}
              options={belts}
              value={belt}
              onChange={setBelt}
            />
            <FilterSelect
              label={TECHNIQUE_EXPLORER_TEXT.levelLabel}
              options={levels}
              value={level}
              onChange={setLevel}
            />
          </div>
        ) : null}
        <div className="technique-result-row">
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
              <TechniqueCard entry={entry} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
