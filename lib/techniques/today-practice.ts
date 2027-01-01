export interface TodayPracticeItem {
  id: string;
  familySlug: string;
  slug: string;
  name: string;
  familyName?: string;
}

const TODAY_KEY = "taekyar-today";
const LEGACY_TODAY_KEY = "taekyar-today-techniques";
export const TODAY_PRACTICE_EVENT = "taekyar-today-change";

function parseStoredList(raw: string | null): unknown[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    if (parsed && typeof parsed === "object") {
      const record = parsed as Record<string, unknown>;
      if (Array.isArray(record.items)) return record.items;
    }
  } catch {
    return [];
  }
  return [];
}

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

export function readTodayPractice(): TodayPracticeItem[] {
  try {
    const entries = [
      ...parseStoredList(window.localStorage.getItem(TODAY_KEY)),
      ...parseStoredList(window.localStorage.getItem(LEGACY_TODAY_KEY)),
    ];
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
  } catch {
    return [];
  }
}

export function writeTodayPractice(items: TodayPracticeItem[]): void {
  window.localStorage.setItem(TODAY_KEY, JSON.stringify(items));
  window.localStorage.removeItem(LEGACY_TODAY_KEY);
  window.dispatchEvent(new Event(TODAY_PRACTICE_EVENT));
}

export function todayPracticeHref(item: TodayPracticeItem): string | null {
  if (!item.familySlug || !item.slug) return null;
  return `/techniques/${item.familySlug}/${item.slug}`;
}

export function isInTodayPractice(items: TodayPracticeItem[], techniqueId: string, techniqueName: string): boolean {
  return items.some((item) => item.id === techniqueId || item.name === techniqueName);
}

export function subscribeTodayPractice(onChange: () => void): () => void {
  window.addEventListener(TODAY_PRACTICE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(TODAY_PRACTICE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function todayPracticeSnapshot(): string {
  return JSON.stringify(readTodayPractice());
}
