export const DEFAULT_R2_PUBLIC_URL =
  "https://pub-9647e65a458f459dabe85731843886b4.r2.dev";

export function r2PublicBase(): string {
  const base = (
    process.env.NEXT_PUBLIC_R2_PUBLIC_URL ??
    process.env.R2_PUBLIC_URL ??
    DEFAULT_R2_PUBLIC_URL
  )
    .trim()
    .replace(/\/$/, "");
  return base || DEFAULT_R2_PUBLIC_URL;
}

export function r2PublicUrl(key: string): string {
  if (key.startsWith("space:")) return "";
  if (/^(https?:|data:|\/)/.test(key)) return key;
  return `${r2PublicBase()}/${key.replace(/^\//, "")}`;
}
