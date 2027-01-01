"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";

import { CACHE_TAGS, updateCacheTags } from "@/lib/cache/server-cache";
import { redirect } from "next/navigation";

import type { BeltFieldErrors, BeltFormState, BeltInput } from "@/lib/admin/types";
import { resolveSlug } from "@/lib/blog/slug";
import { prisma } from "@/lib/prisma";
import { normalizePersianText } from "@/lib/text/normalize";
import { hasSeoData, normalizeSeoInput, requireSession, revalidateSitemapPaths } from "./shared";

const CONDITION_ICONS = new Set(["form", "time", "age", "exam"]);

function clean(value: unknown, max = 4000): string {
  return normalizePersianText(String(value ?? "")).trim().slice(0, max);
}

function cleanList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.map((item) => clean(item, 300)).filter(Boolean))];
}

function revalidateBeltPaths(slug: string) {
  updateCacheTags(CACHE_TAGS.belts, CACHE_TAGS.sitemap);
  revalidateSitemapPaths();
  revalidatePath("/");
  revalidatePath("/belts");
  revalidatePath(`/belts/${slug}`);
  revalidatePath("/dashboard/belts");
  revalidatePath("/dashboard");
}

export async function saveBelt(
  id: number | null,
  _previousState: BeltFormState,
  input: BeltInput,
): Promise<BeltFormState> {
  await requireSession();
  const fieldErrors: BeltFieldErrors = {};
  const name = clean(input.name, 120);
  const color = String(input.color ?? "").trim();
  const poomsae = clean(input.poomsae, 300);
  const goal = clean(input.goal);
  const learningPathTitle = clean(input.learningPathTitle, 300);
  const learningPathDescription = clean(input.learningPathDescription);
  if (!name) fieldErrors.name = "نام کمربند را بنویسید.";
  if (!/^#[0-9a-fA-F]{6}$/.test(color)) fieldErrors.color = "رنگ کمربند را با کد شش رقمی انتخاب کنید.";
  if (!poomsae) fieldErrors.poomsae = "فرم های این مرحله را بنویسید.";
  if (!goal) fieldErrors.goal = "توضیح کمربند را بنویسید.";
  if (!learningPathTitle) fieldErrors.learningPathTitle = "عنوان مسیر یادگیری را بنویسید.";
  if (!learningPathDescription) fieldErrors.learningPathDescription = "توضیح مسیر یادگیری را بنویسید.";
  const slugResolution = resolveSlug(String(input.slug ?? ""), name);
  if (!slugResolution.ok) fieldErrors.slug = "نامک کمربند درست نیست.";
  if (Object.keys(fieldErrors).length > 0) return { status: "error", fieldErrors };

  const existing = id === null
    ? null
    : await prisma.belt.findUnique({ where: { id }, select: { slug: true } }).catch(() => null);
  if (id !== null && !existing) return { status: "error", message: "کمربند پیدا نشد." };

  const conditions = Array.isArray(input.conditions)
    ? input.conditions.flatMap((condition) => {
        const icon = CONDITION_ICONS.has(condition.icon) ? condition.icon : "form";
        const value = clean(condition.value, 200);
        const label = clean(condition.label, 400);
        return value && label ? [{ icon, value, label }] : [];
      })
    : [];
  const faq = Array.isArray(input.faq)
    ? input.faq.flatMap((entry) => {
        const question = clean(entry.question, 500);
        const answer = clean(entry.answer);
        return question && answer ? [{ question, answer }] : [];
      })
    : [];
  const data = {
    slug: slugResolution.ok ? slugResolution.slug : "",
    name,
    color: color.toLowerCase(),
    poomsae,
    goal,
    tags: cleanList(input.tags),
    beltValues: cleanList(input.beltValues),
    conditions,
    learningPathTitle,
    learningPathDescription,
    faq,
    sortOrder: Number.isInteger(input.sortOrder) ? input.sortOrder : 0,
  };
  const seo = normalizeSeoInput(input);
  let beltId = id;
  try {
    if (id === null) {
      const created = await prisma.belt.create({ data, select: { id: true } });
      beltId = created.id;
    } else {
      await prisma.belt.update({ where: { id }, data });
    }
    if (beltId === null) return { status: "error", message: "ذخیره کمربند انجام نشد." };
    if (hasSeoData(seo)) {
      await prisma.seoMetadata.upsert({
        where: { beltId },
        create: { beltId, ...seo },
        update: { ...seo },
      });
    } else {
      await prisma.seoMetadata.deleteMany({ where: { beltId } });
    }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { status: "error", fieldErrors: { slug: "این نامک قبلا برای یک کمربند استفاده شده است." } };
    }
    console.error("saveBelt failed:", error);
    return { status: "error", message: "ذخیره کمربند انجام نشد." };
  }
  revalidateBeltPaths(data.slug);
  if (existing && existing.slug !== data.slug) revalidateBeltPaths(existing.slug);
  redirect("/dashboard/belts");
}

export async function deleteBelt(id: number): Promise<{ ok: boolean; message: string }> {
  await requireSession();
  const existing = await prisma.belt.findUnique({
    where: { id },
    select: { slug: true, name: true },
  }).catch(() => null);
  if (!existing) return { ok: false, message: "کمربند پیدا نشد." };
  try {
    await prisma.belt.delete({ where: { id } });
  } catch (error) {
    console.error("deleteBelt failed:", error);
    return { ok: false, message: "حذف کمربند انجام نشد؛ دوباره تلاش کنید." };
  }
  revalidateBeltPaths(existing.slug);
  return { ok: true, message: `کمربند ${existing.name} حذف شد.` };
}
