export const DEFAULT_R2_PUBLIC_URL =
  "https://pub-9647e65a458f459dabe85731843886b4.r2.dev";

const STALE_R2_PUBLIC_HOSTS = new Set([
  "pub-f07405f15bf04dfba4ea504b0bbf6bc1.r2.dev",
]);

function normalizePublicBase(value: string | undefined): string | null {
  const trimmed = value?.trim().replace(/\/+$/, "");
  if (!trimmed) return null;
  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const url = new URL(candidate);
    if (STALE_R2_PUBLIC_HOSTS.has(url.hostname.toLowerCase())) return null;
    return `${url.origin}${url.pathname.replace(/\/+$/, "")}`;
  } catch {
    return null;
  }
}

export function r2PublicBase(): string {
  return (
    normalizePublicBase(process.env.NEXT_PUBLIC_R2_PUBLIC_URL) ??
    normalizePublicBase(process.env.R2_PUBLIC_URL) ??
    DEFAULT_R2_PUBLIC_URL
  );
}

export function r2PublicUrl(key: string): string {
  if (key.startsWith("space:")) return "";
  if (/^(data:|\/)/.test(key)) return key;
  if (/^https?:\/\//i.test(key)) {
    try {
      const url = new URL(key);
      if (STALE_R2_PUBLIC_HOSTS.has(url.hostname.toLowerCase())) {
        return `${r2PublicBase()}${url.pathname}${url.search}`;
      }
    } catch {
      return key;
    }
    return key;
  }
  return `${r2PublicBase()}/${key.replace(/^\//, "")}`;
}
