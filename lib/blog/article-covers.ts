export interface ArticleCover {
  coverImage: string;
  coverImageAlt: string;
}

export const ARTICLE_COVERS: Record<string, ArticleCover> = {
  "dollyo-chagi-complete-guide": {
    coverImage: "uploads/2027/01/article-dollyo-chagi.webp",
    coverImageAlt: "تکواندوکار در حال اجرای دولیو چاگی به میت",
  },
  "white-to-yellow-belt-path": {
    coverImage: "uploads/2027/01/article-white-yellow-belt.webp",
    coverImageAlt: "هنرجوی کمربند سفید و زرد در تمرین فرم تکواندو",
  },
  "ap-chagi-common-mistakes": {
    coverImage: "uploads/2027/01/article-ap-chagi.webp",
    coverImageAlt: "تکواندوکار در حال اجرای آپ چاگی درست به میت",
  },
  "belt-test-preparation-guide": {
    coverImage: "uploads/2027/01/article-belt-test.webp",
    coverImageAlt: "هنرجو در آزمون کمربند تکواندو روبه روی مربی",
  },
  "kyorugi-basics-for-beginners": {
    coverImage: "uploads/2027/01/article-kyorugi-basics.webp",
    coverImageAlt: "دو تکواندوکار با هوگو در مبارزه کیوروگی",
  },
  "dollyo-chagki-common-mistakes": {
    coverImage: "uploads/2027/01/article-dollyo-mistakes.webp",
    coverImageAlt: "تمرین اصلاح دولیو چاگی با مربی و میت",
  },
  "poomsae-taeguk-one-guide": {
    coverImage: "uploads/2027/01/article-poomsae-taegeuk-one.webp",
    coverImageAlt: "تکواندوکار در حال اجرای تگوک ایل جانگ",
  },
  "olympic-rules-2026-changes": {
    coverImage: "uploads/2027/01/article-olympic-rules.webp",
    coverImageAlt: "مسابقه رسمی تکواندو با داور کنار تشک",
  },
  "home-flexibility-routine": {
    coverImage: "uploads/2027/01/article-home-flexibility.webp",
    coverImageAlt: "تکواندوکار در تمرین کشش و انعطاف در خانه",
  },
  "competition-mindset-stress-control": {
    coverImage: "uploads/2027/01/article-competition-mindset.webp",
    coverImageAlt: "تکواندوکار آرام و متمرکز پیش از مسابقه",
  },
  "belt-test-week-nutrition-plan": {
    coverImage: "uploads/2027/01/article-belt-test-nutrition.webp",
    coverImageAlt: "تکواندوکار کنار میز غذای سالم پیش از آزمون کمربند",
  },
};

export function isGenericArticleCover(
  value: string | null | undefined,
): boolean {
  return (
    !value ||
    value.startsWith("space:") ||
    /(?:^|\/)space-\d+\.(?:webp|jpe?g|png)(?:\?.*)?$/i.test(value)
  );
}

function isUsableArticleCover(value: string): boolean {
  return (
    /^uploads\/\d{4}\/\d{2}\/[^/]+\.(?:webp|jpe?g|png)(?:\?.*)?$/i.test(value) ||
    /^https?:\/\//i.test(value) ||
    value.startsWith("data:") ||
    value.startsWith("/")
  );
}

export function resolveArticleCover(
  slug: string,
  coverImage: string | null | undefined,
  coverImageAlt: string | null | undefined,
): { coverImage: string | null; coverImageAlt: string | null } {
  const known = ARTICLE_COVERS[slug];
  if (
    coverImage &&
    !isGenericArticleCover(coverImage) &&
    isUsableArticleCover(coverImage.trim())
  ) {
    return {
      coverImage: coverImage.trim(),
      coverImageAlt: coverImageAlt ?? null,
    };
  }
  if (known) return known;
  return { coverImage: null, coverImageAlt: coverImageAlt ?? null };
}
