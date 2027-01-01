export interface TodayPracticeItem {
  id: string;
  familySlug: string;
  slug: string;
  name: string;
  familyName?: string;
}

import { parseStoredList } from "@/lib/stores/persist-storage";

export const TODAY_KEY = "taekyar-today";
export const LEGACY_TODAY_KEY = "taekyar-today-techniques";

function normalizeEntry(entry: unknown): TodayPracticeItem | null {
  if (typeof entry === "string") {
    const name = entry.trim();
    if (!name) return null;
    if (name.includes("/")) {
      const [familySlug, slug] = name.split("/", 2);
      if (familySlug && slug) return { id: name, familySlug, slug, name };
    }
    return { id: name, familySlug: "", slug: "", name };
  }
  if (!entry || typeof entry !== "object") return null;
  const record = entry as Record<string, unknown>;
  const familySlug = typeof record.familySlug === "string" ? record.familySlug : "";
  const slug = typeof record.slug === "string" ? record.slug : "";
  const name = typeof record.name === "string" ? record.name.trim() : "";
  const rawId = typeof record.id === "string" ? record.id : "";
  const id = rawId || (familySlug && slug ? `${familySlug}/${slug}` : name);
  if (!id || !name) return null;
  const familyName = typeof record.familyName === "string" && record.familyName.trim() ? record.familyName : undefined;
  return { id, familySlug, slug, name, familyName };
}

export function normalizeTodayPracticeItems(entries: unknown[]): TodayPracticeItem[] {
  const seen = new Set<string>();
  const items: TodayPracticeItem[] = [];
  for (const entry of entries) {
    const item = normalizeEntry(entry);
    if (!item) continue;
    const key = item.id || item.name;
    if (seen.has(key) || seen.has(item.name)) continue;
    seen.add(key);
    seen.add(item.name);
    items.push(item);
  }
  return items;
}

export function readTodayPractice(): TodayPracticeItem[] {
  try {
    return normalizeTodayPracticeItems([
      ...parseStoredList(window.localStorage.getItem(TODAY_KEY), ["items"]),
      ...parseStoredList(window.localStorage.getItem(LEGACY_TODAY_KEY), ["items"]),
    ]);
  } catch {
    return [];
  }
}

export function todayPracticeHref(item: TodayPracticeItem): string | null {
  if (!item.familySlug || !item.slug) return null;
  return `/techniques/${item.familySlug}/${item.slug}`;
}

export function isInTodayPractice(items: TodayPracticeItem[], techniqueId: string, techniqueName: string): boolean {
  return items.some((item) => item.id === techniqueId || item.name === techniqueName);
}
