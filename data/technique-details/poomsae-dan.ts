import type { TechniqueDetail, TechniqueItem } from "../techniques";

export interface TechniqueContentEntry {
  item: Partial<TechniqueItem>;
  detail: TechniqueDetail;
}

export const POOMSAE_DAN_CONTENT: Record<string, TechniqueContentEntry> = {
};
