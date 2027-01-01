import {
  SPACE_IMAGE_1,
  SPACE_IMAGE_2,
  SPACE_IMAGE_3,
  SPACE_IMAGE_4,
  SPACE_IMAGE_5,
  SPACE_IMAGE_6,
} from "@/data/reference/space-images";
import { r2PublicUrl } from "@/lib/media/r2-url";

const SPACE_COVERS: Record<string, string> = {
  "space:1": SPACE_IMAGE_1,
  "space:2": SPACE_IMAGE_2,
  "space:3": SPACE_IMAGE_3,
  "space:4": SPACE_IMAGE_4,
  "space:5": SPACE_IMAGE_5,
  "space:6": SPACE_IMAGE_6,
};

export function resolveCoverImage(value: string | null | undefined): string | null {
  if (!value) return null;
  if (value.startsWith("space:")) return SPACE_COVERS[value] ?? null;
  if (/^(https?:|data:|\/)/.test(value)) return value;
  return r2PublicUrl(value);
}

const TECHNIQUE_FAMILY_IMAGES: Record<string, { src: string; alt: string }> = {
  chagi: {
    src: SPACE_IMAGE_1,
    alt: "دو تکواندوکار در مسابقه و اجرای ضربه پا به حریف",
  },
  maki: {
    src: SPACE_IMAGE_3,
    alt: "تکواندوکار در حال اجرای حرکت دست در پومسه",
  },
  jirugi: {
    src: SPACE_IMAGE_3,
    alt: "تکواندوکار در حال اجرای حرکت دست در پومسه",
  },
  seogi: {
    src: SPACE_IMAGE_3,
    alt: "تکواندوکار با دوبوک سفید در حال اجرای پومسه",
  },
  poomsae: {
    src: SPACE_IMAGE_3,
    alt: "تکواندوکار در حال اجرای پومسه با دوبوک سفید و کمربند مشکی",
  },
};

export function resolveTechniqueImage(
  familySlug: string,
  image: string | null | undefined,
  imageAlt: string | null | undefined,
  techniqueName: string,
): { src: string; alt: string; isFallback: boolean } {
  const resolved = resolveCoverImage(image);
  if (resolved) {
    return {
      src: resolved,
      alt: imageAlt?.trim() || `اجرای ${techniqueName} در تکواندو`,
      isFallback: false,
    };
  }
  const fallback = TECHNIQUE_FAMILY_IMAGES[familySlug] ?? {
    src: SPACE_IMAGE_2,
    alt: "دو تکواندوکار در مسابقه تکواندو",
  };
  return { ...fallback, isFallback: true };
}
