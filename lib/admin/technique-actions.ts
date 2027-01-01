"use server";

import { Prisma } from "@prisma/client";
import { redirect } from "next/navigation";

import { TECHNIQUE_LABELS } from "@/data/dashboard/ui";
import type { TechniqueFamilyFormState, TechniqueFamilyInput, TechniqueFormState, TechniqueInput } from "@/lib/admin/types";
import { prisma } from "@/lib/prisma";
import { hasSeoData, normalizeSeoInput, normalizeTechniqueFamilyInput, normalizeTechniqueInput, requireSession, revalidateTechniqueFamilyPaths, revalidateTechniquePaths } from "./shared";

export async function saveTechnique(
  id: number | null,
  _previousState: TechniqueFormState,
  input: TechniqueInput,
): Promise<TechniqueFormState> {
  await requireSession();

  const result = normalizeTechniqueInput(input);
  if (!result.ok) return { status: "error", fieldErrors: result.fieldErrors };

  const family = await prisma.techniqueFamily
    .findUnique({ where: { id: result.data.familyId }, select: { slug: true } })
    .catch(() => null);
  if (!family) {
    return {
      status: "error",
      fieldErrors: { familyId: TECHNIQUE_LABELS.familyRequired },
    };
  }

  const previous: { slug: string; family: { slug: string } } | null = id === null
    ? null
    : await prisma.technique.findUnique({
        where: { id },
        select: { slug: true, family: { select: { slug: true } } },
      }).catch(() => null);
  if (id !== null && !previous) return { status: "error", message: TECHNIQUE_LABELS.saveError };
  const { seoTitle, seoDescription, keywords, canonical, robotsTags, ...techniqueData } = result.data;
  const seo = normalizeSeoInput({ seoTitle, seoDescription, keywords, canonical, robotsTags });
  try {
    const technique = id === null
      ? await prisma.technique.create({ data: techniqueData, select: { id: true } })
      : await prisma.technique.update({ where: { id }, data: techniqueData, select: { id: true } });
    if (hasSeoData(seo)) {
      await prisma.seoMetadata.upsert({ where: { techniqueId: technique.id }, create: { techniqueId: technique.id, ...seo }, update: { ...seo } });
    } else {
      await prisma.seoMetadata.deleteMany({ where: { techniqueId: technique.id } });
    }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { status: "error", fieldErrors: { slug: TECHNIQUE_LABELS.slugTaken } };
    }
    return { status: "error", message: TECHNIQUE_LABELS.saveError };
  }

  revalidateTechniquePaths(family.slug, result.data.slug);
  if (previous && (previous.slug !== result.data.slug || previous.family.slug !== family.slug)) {
    revalidateTechniquePaths(previous.family.slug, previous.slug);
  }
  redirect("/dashboard/techniques");
}

export async function deleteTechnique(id: number): Promise<{ ok: boolean }> {
  await requireSession();

  try {
    const existing = await prisma.technique.findUnique({
      where: { id },
      select: { slug: true, family: { select: { slug: true } } },
    });
    if (!existing) return { ok: false };
    await prisma.technique.delete({ where: { id } });
    revalidateTechniquePaths(existing.family.slug, existing.slug);
  } catch {
    return { ok: false };
  }

  return { ok: true };
}


export async function saveTechniqueFamily(
  id: number | null,
  _previousState: TechniqueFamilyFormState,
  input: TechniqueFamilyInput,
): Promise<TechniqueFamilyFormState> {
  await requireSession();
  const result = normalizeTechniqueFamilyInput(input);
  if (!result.ok) return { status: "error", fieldErrors: result.fieldErrors };
  const existing = id === null
    ? null
    : await prisma.techniqueFamily.findUnique({ where: { id }, select: { slug: true } }).catch(() => null);
  if (id !== null && !existing) return { status: "error", message: "خانواده فن پیدا نشد." };
  const { seo, seoTitle, seoDescription, keywords, canonical, robotsTags, ...familyData } = result.data;
  void seoTitle; void seoDescription; void keywords; void canonical; void robotsTags;
  let familyId = id;
  try {
    if (id === null) {
      const created = await prisma.techniqueFamily.create({ data: familyData, select: { id: true } });
      familyId = created.id;
    } else {
      await prisma.techniqueFamily.update({ where: { id }, data: familyData });
    }
    if (familyId === null) return { status: "error", message: "ذخیره خانواده فن انجام نشد." };
    if (hasSeoData(seo)) {
      await prisma.seoMetadata.upsert({ where: { techniqueFamilyId: familyId }, create: { techniqueFamilyId: familyId, ...seo }, update: { ...seo } });
    } else {
      await prisma.seoMetadata.deleteMany({ where: { techniqueFamilyId: familyId } });
    }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { status: "error", fieldErrors: { slug: "این نامک قبلا برای یک خانواده فن استفاده شده است." } };
    }
    console.error("saveTechniqueFamily failed:", error);
    return { status: "error", message: "ذخیره خانواده فن انجام نشد." };
  }
  revalidateTechniqueFamilyPaths(familyData.slug);
  if (existing && existing.slug !== familyData.slug) {
    revalidateTechniqueFamilyPaths(existing.slug);
  }
  redirect("/dashboard/techniques/families");
}

export async function deleteTechniqueFamily(
  id: number,
): Promise<{ ok: boolean; message: string }> {
  await requireSession();
  const existing = await prisma.techniqueFamily.findUnique({
    where: { id },
    select: { slug: true, name: true, _count: { select: { techniques: true } } },
  }).catch(() => null);
  if (!existing) return { ok: false, message: "خانواده فن پیدا نشد." };
  if (existing._count.techniques > 0) {
    return {
      ok: false,
      message: `خانواده ${existing.name} حذف نشد؛ هنوز ${existing._count.techniques} فن دارد. اول فن های آن را حذف کنید یا به خانواده دیگری ببرید.`,
    };
  }
  try {
    await prisma.techniqueFamily.delete({ where: { id } });
  } catch (error) {
    console.error("deleteTechniqueFamily failed:", error);
    return { ok: false, message: "حذف خانواده فن انجام نشد؛ دوباره تلاش کنید." };
  }
  revalidateTechniqueFamilyPaths(existing.slug);
  return { ok: true, message: `خانواده ${existing.name} حذف شد.` };
}
