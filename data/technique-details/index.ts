import type { TechniqueDetail, TechniqueItem } from "../techniques";
import { CHAGI_CONTENT } from "./chagi.ts";
import { JIRUGI_CONTENT } from "./jirugi.ts";
import { MAKI_CONTENT } from "./maki.ts";
import { POOMSAE_DAN_CONTENT } from "./poomsae-dan.ts";
import { POOMSAE_TAEGEUK_CONTENT } from "./poomsae-taegeuk.ts";
import { SEOGI_CONTENT } from "./seogi.ts";

export interface TechniqueContentEntry {
  item: Partial<TechniqueItem>;
  detail: TechniqueDetail;
}

export const TECHNIQUE_CONTENT: Record<string, TechniqueContentEntry> = {
  ...Object.fromEntries(
    Object.entries(CHAGI_CONTENT).map(([slug, entry]) => [`chagi/${slug}`, entry]),
  ),
  ...Object.fromEntries(
    Object.entries(MAKI_CONTENT).map(([slug, entry]) => [`maki/${slug}`, entry]),
  ),
  ...Object.fromEntries(
    Object.entries(JIRUGI_CONTENT).map(([slug, entry]) => [`jirugi/${slug}`, entry]),
  ),
  ...Object.fromEntries(
    Object.entries(POOMSAE_TAEGEUK_CONTENT).map(([slug, entry]) => [`poomsae/${slug}`, entry]),
  ),
  ...Object.fromEntries(
    Object.entries(POOMSAE_DAN_CONTENT).map(([slug, entry]) => [`poomsae/${slug}`, entry]),
  ),
  ...Object.fromEntries(
    Object.entries(SEOGI_CONTENT).map(([slug, entry]) => [`seogi/${slug}`, entry]),
  ),
};
