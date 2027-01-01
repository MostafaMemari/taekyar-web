import { revalidatePath } from "next/cache";

import { CACHE_TAGS, updateCacheTags } from "@/lib/cache/server-cache";
import { redirect } from "next/navigation";
import { FAQ_LABELS, POST_FORM_LABELS, PAGES_FORM_LABELS, TAXONOMY_LABELS, TECHNIQUE_LABELS } from "@/data/dashboard/ui";
import { getSession } from "@/lib/auth/auth";
import type {
  FaqFieldErrors,
  FaqInput,
  PageFieldErrors,
  PageInput,
  PostFieldErrors,
  PostInput,
  PostPublishStatus,
  TaxonomyFieldErrors,
  TaxonomyInput,
  TechniqueFamilyFieldErrors,
  TechniqueFamilyInput,
  TechniqueFieldErrors,
  TechniqueInput,
} from "@/lib/admin/types";
import { resolveSlug } from "@/lib/blog/slug";
import {
  normalizeMediaUrlsForStorage,
  sanitizePostHtml,
} from "@/lib/blog/post-content";
import { normalizeStoredMediaValue } from "@/lib/media/r2-url";
import { normalizePersianText, normalizePersianValue } from "@/lib/text/normalize";

export async function requireSession() {
  const session = await getSession();
  if (!session) redirect("/login");
  return session;
}

export function revalidateSitemapPaths() {
  updateCacheTags(CACHE_TAGS.sitemap);
  revalidatePath("/sitemap.xml");
  revalidatePath("/sitemap/pages.xml");
  revalidatePath("/sitemap/blog.xml");
  revalidatePath("/sitemap/categories.xml");
  revalidatePath("/sitemap/tags.xml");
  revalidatePath("/llms.txt");
  revalidatePath("/robots.txt");
}

export function revalidatePostPaths(slug: string) {
  updateCacheTags(
    CACHE_TAGS.blog,
    CACHE_TAGS.posts,
    CACHE_TAGS.categories,
    CACHE_TAGS.tags,
    CACHE_TAGS.faqs,
    CACHE_TAGS.comments,
    CACHE_TAGS.menus,
    CACHE_TAGS.search,
    CACHE_TAGS.sitemap,
  );
  revalidateSitemapPaths();
  revalidatePath("/", "layout");
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/blog/category/[...path]", "page");
  revalidatePath("/blog/tag/[slug]", "page");
  revalidatePath("/dashboard/posts");
  revalidatePath("/dashboard/posts/trash");
  revalidatePath("/dashboard/comments");
}

export function revalidateCommentTargets(slug: string) {
  updateCacheTags(CACHE_TAGS.comments);
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/dashboard/comments");
  revalidatePath("/dashboard");
}

export function revalidateTaxonomy(kind: "categories" | "tags") {
  updateCacheTags(
    CACHE_TAGS.blog,
    CACHE_TAGS.posts,
    CACHE_TAGS.categories,
    CACHE_TAGS.tags,
    CACHE_TAGS.menus,
    CACHE_TAGS.search,
    CACHE_TAGS.sitemap,
  );
  revalidateSitemapPaths();
  revalidatePath("/", "layout");
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/blog/category/[...path]", "page");
  revalidatePath("/blog/tag/[slug]", "page");
  revalidatePath("/techniques/[family]", "page");
  revalidatePath(`/dashboard/${kind}`);
  revalidatePath("/dashboard");
}

export function revalidateMedia() {
  revalidatePath("/dashboard/media");
  revalidatePath("/dashboard");
}

export function revalidatePagePaths(slug: string) {
  updateCacheTags(CACHE_TAGS.pages, CACHE_TAGS.menus, CACHE_TAGS.sitemap);
  revalidateSitemapPaths();
  revalidatePath("/", "layout");
  revalidatePath(`/${slug}`);
  revalidatePath("/dashboard/pages");
}

export function revalidateFaqPaths(slug?: string) {
  updateCacheTags(CACHE_TAGS.faqs, CACHE_TAGS.posts);
  revalidatePath("/");
  revalidatePath("/faq");
  revalidatePath("/dashboard/faqs");
  revalidatePath("/dashboard");
  if (slug) {
    revalidatePostPaths(slug);
    revalidatePath(`/dashboard/posts/${slug}/edit`);
  }
}

export function normalizeOptionalText(value: unknown): string | null {
  const text = normalizePersianText(String(value ?? "")).trim();
  return text.length > 0 ? text : null;
}

function normalizeOptionalRaw(value: unknown): string | null {
  const text = String(value ?? "").trim();
  return text.length > 0 ? text : null;
}

export interface NormalizedSeo {
  seoTitle: string | null;
  seoDescription: string | null;
  keywords: string | null;
  canonical: string | null;
  robotsTags: string | null;
}

export function hasSeoData(seo: NormalizedSeo): boolean {
  return (
    seo.seoTitle !== null ||
    seo.seoDescription !== null ||
    seo.keywords !== null ||
    seo.canonical !== null ||
    seo.robotsTags !== null
  );
}

export function normalizeSeoInput(input: {
  seoTitle?: unknown;
  seoDescription?: unknown;
  keywords?: unknown;
  canonical?: unknown;
  robotsTags?: unknown;
}): NormalizedSeo {
  return {
    seoTitle: normalizeOptionalText(input.seoTitle),
    seoDescription: normalizeOptionalText(input.seoDescription),
    keywords: normalizeOptionalText(input.keywords),
    canonical: normalizeOptionalRaw(input.canonical),
    robotsTags: normalizeOptionalRaw(input.robotsTags),
  };
}

export interface NormalizedTaxonomy {
  name: string;
  slug: string;
  parentId: number | null;
  image: string | null;
  imageAlt: string | null;
  description: string | null;
  seo: NormalizedSeo;
}

export type TaxonomyValidationResult =
  | { ok: true; data: NormalizedTaxonomy; slugAutoGenerated: boolean }
  | { ok: false; fieldErrors: TaxonomyFieldErrors; message?: string };

export function normalizeTaxonomyInput(input: TaxonomyInput): TaxonomyValidationResult {
  const fieldErrors: TaxonomyFieldErrors = {};

  const name = normalizePersianText(String(input.name ?? "")).trim();
  if (!name) fieldErrors.name = TAXONOMY_LABELS.nameRequired;

  const slugResolution = resolveSlug(String(input.slug ?? ""), name);
  if (!slugResolution.ok) {
    fieldErrors.slug =
      slugResolution.reason === "empty" ? TAXONOMY_LABELS.slugRequired : TAXONOMY_LABELS.slugInvalid;
  }

  let parentId: number | null = null;
  let parentInvalid = false;
  if (input.parentId !== null && input.parentId !== undefined) {
    const parsed = Number(input.parentId);
    if (!Number.isInteger(parsed) || parsed <= 0) {
      parentInvalid = true;
    } else {
      parentId = parsed;
    }
  }

  if (Object.keys(fieldErrors).length > 0 || parentInvalid) {
    return {
      ok: false,
      fieldErrors,
      ...(parentInvalid ? { message: TAXONOMY_LABELS.parentInvalid } : {}),
    };
  }

  const description = normalizeOptionalText(input.description);

  return {
    ok: true,
    slugAutoGenerated: slugResolution.ok && slugResolution.autoGenerated,
    data: {
      name,
      slug: slugResolution.ok ? slugResolution.slug : "",
      parentId,
      image: normalizeStoredMediaValue(String(input.image ?? "")),
      imageAlt: normalizeOptionalText(input.imageAlt),
      description: description
        ? normalizeMediaUrlsForStorage(sanitizePostHtml(description))
        : null,
      seo: normalizeSeoInput(input),
    },
  };
}

export interface NormalizedPost {
  title: string;
  slug: string;
  excerpt: string | null;
  categoryIds: number[];
  tagIds: number[];
  readTimeMinutes: number | null;
  content: string | null;
  coverImage: string | null;
  coverImageAlt: string | null;
  quickSummary: string | null;
  coachTip: string | null;
  keyPoints: string[];
  safetyNote: string | null;
  practicePlan: string | null;
  seo: NormalizedSeo;
  status: PostPublishStatus;
  faqs?: FaqInput[];
}

export type PostValidationResult =
  | { ok: true; data: NormalizedPost; slugAutoGenerated: boolean }
  | { ok: false; fieldErrors: PostFieldErrors };export function normalizePostInput(input: PostInput): PostValidationResult {
  const errors: PostFieldErrors = {};

  const title = normalizePersianText(String(input.title ?? "")).trim();
  if (!title) errors.title = POST_FORM_LABELS.titleRequired;

  const slugResolution = resolveSlug(String(input.slug ?? ""), title);
  if (!slugResolution.ok) {
    errors.slug =
      slugResolution.reason === "empty" ? POST_FORM_LABELS.slugRequired : POST_FORM_LABELS.slugInvalid;
  }

  const categoryIds = Array.isArray(input.categoryIds)
    ? Array.from(
        new Set(
          input.categoryIds
            .map((id) => Number(id))
            .filter((id) => Number.isInteger(id) && id > 0),
        ),
      )
    : [];

  const tagIds = Array.isArray(input.tagIds)
    ? input.tagIds.map((id) => Number(id)).filter((id) => Number.isInteger(id) && id > 0)
    : [];

  const readTimeRaw = String(input.readTimeMinutes ?? "").trim();
  let readTimeMinutes: number | null = null;
  if (readTimeRaw !== "") {
    const parsed = Number(readTimeRaw);
    if (Number.isInteger(parsed) && parsed > 0) {
      readTimeMinutes = parsed;
    } else {
      errors.readTimeMinutes = POST_FORM_LABELS.readTimeInvalid;
    }
  }

  if (Object.keys(errors).length > 0) return { ok: false, fieldErrors: errors };

  const excerpt = normalizePersianText(String(input.excerpt ?? "")).trim();
  const rawContent = String(input.content ?? "").trim();

  return {
    ok: true,
    slugAutoGenerated: slugResolution.ok && slugResolution.autoGenerated,
    data: {
      title,
      slug: slugResolution.ok ? slugResolution.slug : "",
      excerpt: excerpt.length > 0 ? excerpt : null,
      categoryIds,
      tagIds,
      readTimeMinutes,
      content:
        rawContent.length > 0
          ? normalizeMediaUrlsForStorage(sanitizePostHtml(rawContent))
          : null,
      coverImage: normalizeStoredMediaValue(String(input.coverImage ?? "")),
      coverImageAlt: normalizeOptionalText(input.coverImageAlt),
      quickSummary: normalizeOptionalText(input.quickSummary),
      coachTip: normalizeOptionalText(input.coachTip),
      keyPoints: Array.isArray(input.keyPoints) ? input.keyPoints.map((item) => normalizePersianText(String(item)).trim()).filter(Boolean).slice(0, 12) : [],
      safetyNote: normalizeOptionalText(input.safetyNote),
      practicePlan: normalizeOptionalText(input.practicePlan),
      seo: normalizeSeoInput(input),
      status: input.status === "DRAFT" ? "DRAFT" : "PUBLISHED",
      faqs: input.faqs === undefined ? undefined : normalizePostFaqs(input.faqs),
    },
  };
}

export interface NormalizedPage {
  title: string;
  slug: string;
  content: string | null;
  coverImage: string | null;
  coverImageAlt: string | null;
  seo: NormalizedSeo;
  status: PostPublishStatus;
}

export type PageValidationResult =
  | { ok: true; data: NormalizedPage; slugAutoGenerated: boolean }
  | { ok: false; fieldErrors: PageFieldErrors };

export function normalizePageInput(input: PageInput): PageValidationResult {
  const errors: PageFieldErrors = {};

  const title = normalizePersianText(String(input.title ?? "")).trim();
  if (!title) errors.title = PAGES_FORM_LABELS.titleRequired;

  const slugResolution = resolveSlug(String(input.slug ?? ""), title);
  if (!slugResolution.ok) {
    errors.slug =
      slugResolution.reason === "empty" ? PAGES_FORM_LABELS.slugRequired : PAGES_FORM_LABELS.slugInvalid;
  }

  if (Object.keys(errors).length > 0) return { ok: false, fieldErrors: errors };

  const rawContent = String(input.content ?? "").trim();

  return {
    ok: true,
    slugAutoGenerated: slugResolution.ok && slugResolution.autoGenerated,
    data: {
      title,
      slug: slugResolution.ok ? slugResolution.slug : "",
      content:
        rawContent.length > 0
          ? normalizeMediaUrlsForStorage(sanitizePostHtml(rawContent))
          : null,
      coverImage: normalizeStoredMediaValue(String(input.coverImage ?? "")),
      coverImageAlt: normalizeOptionalText(input.coverImageAlt),
      seo: normalizeSeoInput(input),
      status: input.status === "DRAFT" ? "DRAFT" : "PUBLISHED",
    },
  };
}

export const FAQ_QUESTION_MAX_LENGTH = 300;
export const FAQ_ANSWER_MAX_LENGTH = 5000;

export type FaqValidationResult =
  | { ok: true; data: FaqInput }
  | { ok: false; fieldErrors: FaqFieldErrors; message?: string };

export function normalizeFaqInput(input: FaqInput): FaqValidationResult {
  const fieldErrors: FaqFieldErrors = {};
  const question = normalizePersianText(String(input.question ?? "")).trim();
  const answer = normalizePersianText(String(input.answer ?? "")).trim();

  if (!question) {
    fieldErrors.question = FAQ_LABELS.questionRequired;
  } else if (question.length > FAQ_QUESTION_MAX_LENGTH) {
    fieldErrors.question = FAQ_LABELS.questionTooLong;
  }

  if (!answer) {
    fieldErrors.answer = FAQ_LABELS.answerRequired;
  } else if (answer.length > FAQ_ANSWER_MAX_LENGTH) {
    fieldErrors.answer = FAQ_LABELS.answerTooLong;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  return { ok: true, data: { question, answer } };
}

export function normalizePostFaqs(value: unknown): FaqInput[] {
  if (!Array.isArray(value)) return [];
  const faqs: FaqInput[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const result = normalizeFaqInput(item as FaqInput);
    if (result.ok) faqs.push(result.data);
  }
  return faqs.slice(0, 30);
}


export function revalidateTechniquePaths(familySlug?: string, slug?: string) {
  updateCacheTags(
    CACHE_TAGS.techniques,
    CACHE_TAGS.techniqueFamilies,
    CACHE_TAGS.belts,
    CACHE_TAGS.search,
    CACHE_TAGS.sitemap,
  );
  revalidateSitemapPaths();
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/techniques");
  revalidatePath("/techniques/[family]", "page");
  revalidatePath("/techniques/[family]/[slug]", "page");
  revalidatePath("/belts");
  revalidatePath("/belts/[slug]", "page");
  revalidatePath("/blog/[slug]", "page");
  if (familySlug) revalidatePath(`/techniques/${familySlug}`);
  if (familySlug && slug) revalidatePath(`/techniques/${familySlug}/${slug}`);
  revalidatePath("/dashboard/techniques");
  revalidatePath("/dashboard");
}

export type TechniqueValidationResult =
  | { ok: true; data: TechniqueInput }
  | { ok: false; fieldErrors: TechniqueFieldErrors };

function cleanText(value: unknown, maxLength = 2000): string {
  return normalizePersianText(String(value ?? "")).trim().slice(0, maxLength);
}

function cleanStringList(value: unknown, maxItems = 40): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => cleanText(item, 1000))
    .filter((item) => item.length > 0)
    .slice(0, maxItems);
}

export function normalizeTechniqueInput(input: TechniqueInput): TechniqueValidationResult {
  const fieldErrors: TechniqueFieldErrors = {};
  const name = cleanText(input.name, 200);
  if (!name) fieldErrors.name = TECHNIQUE_LABELS.nameRequired;

  const familyId = Number(input.familyId);
  if (!Number.isInteger(familyId) || familyId <= 0) {
    fieldErrors.familyId = TECHNIQUE_LABELS.familyRequired;
  }

  const slug = cleanText(input.slug, 200).toLowerCase();
  if (!slug) {
    fieldErrors.slug = TECHNIQUE_LABELS.slugRequired;
  } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    fieldErrors.slug = TECHNIQUE_LABELS.slugInvalid;
  }

  if (Object.keys(fieldErrors).length > 0) return { ok: false, fieldErrors };

  const sortOrderRaw = Number(input.sortOrder);
  return {
    ok: true,
    data: {
      ...normalizeSeoInput(input),
      familyId,
      name,
      korean: cleanText(input.korean, 200),
      latin: cleanText(input.latin, 200),
      slug,
      belt: cleanText(input.belt, 200),
      level: cleanText(input.level, 200),
      uses: cleanStringList(input.uses, 12),
      hint: cleanText(input.hint, 2000),
      summary: normalizeOptionalText(cleanText(input.summary, 8000)),
      image: null,
      imageAlt: null,
      videoUrl: normalizeOptionalRaw(String(input.videoUrl ?? "").trim().slice(0, 2000)),
      phases: (Array.isArray(input.phases) ? input.phases : [])
        .map((phase) => ({
          title: cleanText(phase?.title, 300),
          subtitle: cleanText(phase?.subtitle, 300) || undefined,
          description: cleanText(phase?.description, 3000),
        }))
        .filter((phase) => phase.title || phase.description)
        .slice(0, 12),
      steps: (Array.isArray(input.steps) ? input.steps : [])
        .map((step) => ({
          title: cleanText(step?.title, 300) || undefined,
          description: cleanText(step?.description, 3000),
        }))
        .filter((step) => step.description)
        .slice(0, 30),
      coachPoints: cleanStringList(input.coachPoints),
      mistakes: (Array.isArray(input.mistakes) ? input.mistakes : [])
        .map((mistake) => ({
          title: cleanText(mistake?.title, 300),
          description: cleanText(mistake?.description, 2000) || undefined,
          fix: cleanText(mistake?.fix, 3000),
          drill: cleanText(mistake?.drill, 2000) || undefined,
        }))
        .filter((mistake) => mistake.title || mistake.fix)
        .slice(0, 20),
      dose: (Array.isArray(input.dose) ? input.dose : [])
        .map((dose) => ({
          level: cleanText(dose?.level, 200),
          prescription: cleanText(dose?.prescription, 1000),
        }))
        .filter((dose) => dose.level || dose.prescription)
        .slice(0, 12),
      combinations: (Array.isArray(input.combinations) ? input.combinations : [])
        .map((combination) =>
          Array.isArray(combination)
            ? cleanStringList(combination, 8)
            : cleanText(combination, 1000),
        )
        .filter((combination) =>
          Array.isArray(combination) ? combination.length > 0 : combination.length > 0,
        )
        .slice(0, 20),
      mastery: cleanStringList(input.mastery),
      extras: {
        ...(input.extras && typeof input.extras === "object" && !Array.isArray(input.extras)
          ? normalizePersianValue(input.extras)
          : {}),
        manualContent: true,
        contentVersion: Math.max(
          typeof input.extras?.contentVersion === "number" ? input.extras.contentVersion : 0,
          4,
        ),
      },
      sortOrder: Number.isInteger(sortOrderRaw) ? sortOrderRaw : 0,
      status: input.status === "DRAFT" ? "DRAFT" : "PUBLISHED",
    },
  };
}


export type TechniqueFamilyValidationResult =
  | { ok: true; data: TechniqueFamilyInput & { seo: NormalizedSeo } }
  | { ok: false; fieldErrors: TechniqueFamilyFieldErrors };

export function normalizeTechniqueFamilyInput(input: TechniqueFamilyInput): TechniqueFamilyValidationResult {
  const fieldErrors: TechniqueFamilyFieldErrors = {};
  const slug = cleanText(input.slug, 200).toLowerCase();
  const name = cleanText(input.name, 200);
  const description = cleanText(input.description, 4000);
  const videoUrl = normalizeOptionalRaw(String(input.videoUrl ?? "").trim().slice(0, 2000));
  if (!slug) {
    fieldErrors.slug = "نامک خانواده فن را بنویسید.";
  } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    fieldErrors.slug = "نامک فقط با حروف انگلیسی کوچک، عدد و خط تیره ساخته می شود.";
  }
  if (!name) fieldErrors.name = "نام خانواده فن را بنویسید.";
  if (!description) fieldErrors.description = "توضیح خانواده فن را بنویسید.";
  if (videoUrl) {
    try {
      const parsed = new URL(videoUrl);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        fieldErrors.videoUrl = "لینک فیلم باید با http یا https شروع شود.";
      }
    } catch {
      fieldErrors.videoUrl = "لینک فیلم درست نیست؛ نشانی کامل فیلم را بنویسید.";
    }
  }
  if (Object.keys(fieldErrors).length > 0) return { ok: false, fieldErrors };
  const sortOrder = Number(input.sortOrder);
  return {
    ok: true,
    data: {
      ...normalizeSeoInput(input),
      seo: normalizeSeoInput(input),
      slug,
      name,
      korean: cleanText(input.korean, 200),
      group: cleanText(input.group, 200),
      description,
      image: normalizeStoredMediaValue(String(input.image ?? "").trim().slice(0, 2000)),
      imageAlt: normalizeOptionalText(cleanText(input.imageAlt, 500)),
      videoUrl,
      sortOrder: Number.isInteger(sortOrder) ? sortOrder : 0,
    },
  };
}

export function revalidateTechniqueFamilyPaths(slug?: string) {
  updateCacheTags(
    CACHE_TAGS.techniques,
    CACHE_TAGS.techniqueFamilies,
    CACHE_TAGS.belts,
    CACHE_TAGS.search,
    CACHE_TAGS.sitemap,
  );
  revalidateSitemapPaths();
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/techniques");
  revalidatePath("/techniques/[family]", "page");
  revalidatePath("/techniques/[family]/[slug]", "page");
  revalidatePath("/belts");
  revalidatePath("/belts/[slug]", "page");
  revalidatePath("/blog/[slug]", "page");
  if (slug) revalidatePath(`/techniques/${slug}`);
  revalidatePath("/dashboard/techniques");
  revalidatePath("/dashboard/techniques/families");
  revalidatePath("/dashboard");
}
