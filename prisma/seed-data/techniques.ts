import { TECHNIQUE_CONTENT } from "../../data/technique-details/index.ts";
import {
  TECHNIQUE_FAMILIES,
  type TechniqueDetail,
  type TechniqueFamilyData,
  type TechniqueItem,
} from "../../data/techniques.ts";

export const TECHNIQUE_CONTENT_VERSION = 16;

export interface TechniqueSeed {
  family: TechniqueFamilyData;
  item: TechniqueItem;
  detail: TechniqueDetail;
  sortOrder: number;
}

export const TECHNIQUE_SEED: TechniqueSeed[] = TECHNIQUE_FAMILIES.flatMap((family) =>
  family.items.map((item, index) => {
    const content = TECHNIQUE_CONTENT[`${family.slug}/${item.slug}`];
    if (!content) {
      throw new Error(`Missing complete technique content for ${family.slug}/${item.slug}`);
    }
    return {
      family,
      item: { ...item, ...content.item, slug: item.slug },
      detail: content.detail,
      sortOrder: index,
    };
  }),
);
