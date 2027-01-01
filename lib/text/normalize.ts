export function normalizePersianText(value: string): string {
  return value
    .replace(/ /gi, " ")
    .replace(/[ \t]*\u200c[ \t]*/g, " ")
    .replaceAll("\u0647\u0654", "\u0647")
    .replaceAll("\u0627\u064b", "\u0627");
}

export function normalizePersianValue<T>(value: T): T {
  if (typeof value === "string") return normalizePersianText(value) as T;
  if (Array.isArray(value)) return value.map((item) => normalizePersianValue(item)) as T;
  if (value && typeof value === "object") {
    if (value instanceof Date) return value;
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, normalizePersianValue(item)]),
    ) as T;
  }
  return value;
}
