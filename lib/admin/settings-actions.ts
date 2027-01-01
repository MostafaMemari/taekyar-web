"use server";

import { revalidatePath } from "next/cache";

import { CACHE_TAGS, updateCacheTags } from "@/lib/cache/server-cache";
import { SETTINGS_LABELS } from "@/data/dashboard/settings";
import type { SiteSettingsFieldErrors, SiteSettingsInput } from "@/lib/admin/types";
import { prisma } from "@/lib/prisma";
import { requireSession } from "./shared";
import { normalizeStoredMediaValue } from "@/lib/media/r2-url";
import { normalizePersianText } from "@/lib/text/normalize";

export interface SiteSettingsFormState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: SiteSettingsFieldErrors;
}

function normalizeSiteName(value: unknown): string {
  return normalizePersianText(String(value ?? "")).trim();
}

function normalizeUrl(value: unknown): string | null | "invalid" {
  const text = String(value ?? "").trim();
  if (!text) return null;
  try {
    const url = new URL(text);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "invalid";
    return text;
  } catch {
    return "invalid";
  }
}

function normalizeSettingsInput(input: SiteSettingsInput): {
  ok: true;
  data: SiteSettingsInput;
} | {
  ok: false;
  fieldErrors: SiteSettingsFieldErrors;
} {
  const errors: SiteSettingsFieldErrors = {};

  const siteName = normalizeSiteName(input.siteName);
  const siteTitle = normalizeSiteName(input.siteTitle);
  const siteDescription = normalizeSiteName(input.siteDescription);
  if (!siteName) errors.siteName = SETTINGS_LABELS.required;
  if (!siteTitle) errors.siteTitle = SETTINGS_LABELS.required;
  if (!siteDescription) errors.siteDescription = SETTINGS_LABELS.required;

  const socials = {
    telegramUrl: normalizeUrl(input.telegramUrl),
    instagramUrl: normalizeUrl(input.instagramUrl),
    youtubeUrl: normalizeUrl(input.youtubeUrl),
    twitterUrl: normalizeUrl(input.twitterUrl),
    appDownloadUrl: normalizeUrl(input.appDownloadUrl),
  };
  for (const [key, result] of Object.entries(socials)) {
    if (result === "invalid") {
      errors[key as keyof SiteSettingsFieldErrors] = SETTINGS_LABELS.urlInvalid;
    }
  }

  if (Object.keys(errors).length > 0) return { ok: false, fieldErrors: errors };

  const optionalText = (value: unknown) => {
    const text = normalizeSiteName(value);
    return text.length > 0 ? text : null;
  };

  return {
    ok: true,
    data: {
      siteName,
      siteTitle,
      siteDescription,
      defaultSeoTitle: optionalText(input.defaultSeoTitle),
      defaultSeoDescription: optionalText(input.defaultSeoDescription),
      logoImage: normalizeStoredMediaValue(String(input.logoImage ?? "")),
      logoImageAlt: optionalText(input.logoImageAlt),
      faviconImage: normalizeStoredMediaValue(String(input.faviconImage ?? "")),
      defaultOgImage: normalizeStoredMediaValue(
        String(input.defaultOgImage ?? ""),
      ),
      defaultOgImageAlt: optionalText(input.defaultOgImageAlt),
      telegramUrl: socials.telegramUrl === "invalid" ? null : socials.telegramUrl,
      instagramUrl: socials.instagramUrl === "invalid" ? null : socials.instagramUrl,
      youtubeUrl: socials.youtubeUrl === "invalid" ? null : socials.youtubeUrl,
      twitterUrl: socials.twitterUrl === "invalid" ? null : socials.twitterUrl,
      appDownloadUrl: socials.appDownloadUrl === "invalid" ? null : socials.appDownloadUrl,
    },
  };
}

export async function saveSiteSettings(input: SiteSettingsInput): Promise<SiteSettingsFormState> {
  await requireSession();

  const result = normalizeSettingsInput(input);
  if (!result.ok) return { status: "error", fieldErrors: result.fieldErrors };

  try {
    await prisma.siteSettings.upsert({
      where: { id: 1 },
      update: result.data,
      create: { id: 1, ...result.data },
    });
  } catch (error) {
    console.error("saveSiteSettings failed:", error);
    return { status: "error", message: SETTINGS_LABELS.error };
  }

  updateCacheTags(CACHE_TAGS.siteSettings, CACHE_TAGS.sitemap);
  revalidatePath("/", "layout");
  revalidatePath("/llms.txt");
  return { status: "success", message: SETTINGS_LABELS.saved };
}
