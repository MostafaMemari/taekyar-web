export function r2PublicUrl(key: string): string {
  if (key.startsWith("space:")) return "";
  if (/^(https?:|data:|\/)/.test(key)) return key;
  const base = (process.env.R2_PUBLIC_URL ?? "").trim().replace(/\/$/, "");
  return base ? `${base}/${key}` : `/${key}`;
}
