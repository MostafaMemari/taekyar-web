export const DEFAULT_R2_PUBLIC_URL =
  "https://pub-9647e65a458f459dabe85731843886b4.r2.dev";

const STALE_R2_PUBLIC_HOSTS = new Set([
  "pub-f07405f15bf04dfba4ea504b0bbf6bc1.r2.dev",
]);

const UPLOAD_KEY_PATTERN = /^uploads\/\d{4}\/\d{2}\/[^/]+$/;

const LEGACY_SPACE_IMAGE_PATTERN = /^uploads\/2027\/01\/(space-[1-4])\.jpg$/;

function modernizeLegacyKey(key: string): string {
  return key.replace(LEGACY_SPACE_IMAGE_PATTERN, "uploads/2027/01/$1.webp");
}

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

function decodePath(pathname: string): string {
  try {
    return decodeURIComponent(pathname);
  } catch {
    return pathname;
  }
}

function keyFromPathname(pathname: string): string | null {
  const path = decodePath(pathname).replace(/^\/+/, "");
  if (UPLOAD_KEY_PATTERN.test(path)) return modernizeLegacyKey(path);
  const marker = path.indexOf("uploads/");
  if (marker > 0) {
    const key = path.slice(marker);
    if (UPLOAD_KEY_PATTERN.test(key)) return modernizeLegacyKey(key);
  }
  return null;
}

export function normalizeMediaKey(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return trimmed;
  if (trimmed.startsWith("space:") || trimmed.startsWith("data:")) {
    return trimmed;
  }
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const url = new URL(trimmed);
      const host = url.hostname.toLowerCase();
      const key = keyFromPathname(url.pathname);
      if (key) return key;
      if (host.endsWith(".r2.dev") || STALE_R2_PUBLIC_HOSTS.has(host)) {
        return modernizeLegacyKey(decodePath(url.pathname).replace(/^\/+/, ""));
      }
      const base = new URL(r2PublicBase());
      if (host === base.hostname.toLowerCase()) {
        const basePath = base.pathname.replace(/\/+$/, "");
        const path = decodePath(url.pathname);
        if (basePath && path.startsWith(`${basePath}/`)) {
          return modernizeLegacyKey(path.slice(basePath.length + 1));
        }
        return modernizeLegacyKey(path.replace(/^\/+/, ""));
      }
    } catch {
      return trimmed;
    }
    return trimmed;
  }
  const key = keyFromPathname(trimmed);
  if (key) return key;
  return modernizeLegacyKey(trimmed);
}

export function normalizeStoredMediaValue(
  value: string | null | undefined,
): string | null {
  const trimmed = String(value ?? "").trim();
  if (!trimmed) return null;
  return normalizeMediaKey(trimmed);
}

export function r2PublicUrl(value: string): string {
  const normalized = normalizeMediaKey(value);
  if (!normalized || normalized.startsWith("space:")) return "";
  if (
    normalized.startsWith("data:") ||
    normalized.startsWith("/") ||
    /^https?:\/\//i.test(normalized)
  ) {
    return normalized;
  }
  const encodedKey = normalized
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `${r2PublicBase()}/${encodedKey}`;
}
