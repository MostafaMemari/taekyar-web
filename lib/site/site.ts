export const SITE_NAME = "تک یار";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://taekyar.ir";

export const FALLBACK_SITE_SETTINGS = {
  siteName: SITE_NAME,
  siteTitle: "تک یار | مرجع تکواندو",
  siteDescription:
    "مرجع فارسی تکواندو؛ آموزش فن ها، فرم ها و پومسه، مسیر کمربندها، مقاله های آموزشی و معرفی اپ تک یار برای هنرجو و مربی.",
} as const;
