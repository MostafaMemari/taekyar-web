"use server";

import { Prisma } from "@prisma/client";
import { redirect } from "next/navigation";

import { TECHNIQUE_LABELS } from "@/data/dashboard/ui";
import type { TechniqueFormState, TechniqueInput } from "@/lib/admin/types";
import { prisma } from "@/lib/prisma";
import { normalizeTechniqueInput, requireSession, revalidateTechniquePaths } from "./shared";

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

  let previous: { slug: string; family: { slug: string } } | null = null;
  try {
    if (id === null) {
      await prisma.technique.create({ data: result.data });
    } else {
      previous = await prisma.technique.findUnique({
        where: { id },
        select: { slug: true, family: { select: { slug: true } } },
      });
      if (!previous) return { status: "error", message: TECHNIQUE_LABELS.saveError };
      await prisma.technique.update({ where: { id }, data: result.data });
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
