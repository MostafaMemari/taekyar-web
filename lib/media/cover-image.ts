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
