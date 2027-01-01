import {
  SPACE_IMAGE_1,
  SPACE_IMAGE_2,
  SPACE_IMAGE_3,
  SPACE_IMAGE_4,
  SPACE_IMAGE_5,
  SPACE_IMAGE_6,
} from "@/lib/media/reference-images";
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
  return r2PublicUrl(value);
}

export function techniqueImageKey(familySlug: string, techniqueSlug: string): string {
  return `uploads/2027/01/technique-${familySlug}-${techniqueSlug}-studio.webp`;
}

export function resolveTechniqueImage(
  familySlug: string,
  techniqueSlug: string,
  image: string | null | undefined,
  imageAlt: string | null | undefined,
  techniqueName: string,
): { src: string; alt: string; isFallback: boolean } {
  const defaultKey = techniqueImageKey(familySlug, techniqueSlug);
  const legacyKey = defaultKey.replace("-studio.webp", ".webp");
  const resolved = resolveCoverImage(image === legacyKey ? defaultKey : image);
  if (resolved) {
    return {
      src: resolved,
      alt: imageAlt?.trim() || `اجرای ${techniqueName} در تکواندو`,
      isFallback: false,
    };
  }
  return {
    src: r2PublicUrl(techniqueImageKey(familySlug, techniqueSlug)),
    alt: `تصویر اجرای ${techniqueName} در تکواندو`,
    isFallback: true,
  };
}
