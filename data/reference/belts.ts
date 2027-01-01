import { SPACE_BELTS } from "./space";

export interface BeltPageData {
  slug: string;
  name: string;
  color: string;
  poomsae: string;
  goal: string;
  tags: readonly string[];
  beltValues: string[];
}

const BELT_SLUGS = ["white", "yellow", "green", "blue", "red", "black"] as const;

const BELT_VALUES: Record<(typeof BELT_SLUGS)[number], string[]> = {
  white: ["سفید"],
  yellow: ["زرد"],
  green: ["سبز"],
  blue: ["آبی"],
  red: ["قرمز"],
  black: [
    "مشکی",
    "مشکی دان ۱",
    "مشکی دان ۲",
    "مشکی دان ۳",
    "مشکی دان ۴",
    "مشکی دان ۵",
    "مشکی دان ۶",
    "مشکی دان ۷",
    "مشکی دان ۸",
    "مشکی دان ۹",
  ],
};

export const BELT_PAGES: BeltPageData[] = SPACE_BELTS.map((belt, index) => ({
  slug: BELT_SLUGS[index],
  name: belt.name,
  color: belt.color,
  poomsae: belt.poomsae,
  goal: belt.desc,
  tags: belt.tags,
  beltValues: BELT_VALUES[BELT_SLUGS[index]],
}));

export function getBeltPage(slug: string): BeltPageData | undefined {
  return BELT_PAGES.find((belt) => belt.slug === slug);
}

export const BELT_DETAIL_TEXT = {
  eyebrow: "مسیر کمربند در تک یار",
  goalTitle: "هدف این مرحله",
  poomsaeTitle: "پومسه این مرحله",
  poomsaeEmpty: "در این مرحله پومسه تگوک در برنامه مرجع تک یار نیست و تمرکز روی فن های پایه است.",
  techniquesTitle: "فن های این کمربند در مرجع تک یار",
  techniquesDescription: "این فهرست فقط فن هایی را نشان می دهد که در مرجع تک یار برای همین کمربند ثبت شده اند.",
  previousLabel: "کمربند قبلی",
  nextLabel: "کمربند بعدی",
  allBeltsLabel: "همه کمربندها",
  techniqueUnit: "فن",
  poomsaeUnit: "پومسه",
};
