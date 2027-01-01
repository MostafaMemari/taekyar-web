export const POST_LAYOUT = {
  postColumns: "lg:grid-cols-[minmax(0,1fr)_18rem] xl:grid-cols-[minmax(0,1fr)_20rem]",
} as const;

export const RELATED_POSTS_COUNT = 3;

export const TRAINING_GUIDE_SLUGS = [
  "poomsae-taeguk-one-guide",
  "home-flexibility-routine",
  "dollyo-chagki-common-mistakes",
] as const;

export const BLOG_APP_CTA = {
  title: "فن را در مجله بخوان، در اپ تمرین کن",
  description:
    "اپ تک یار برای تمرین روزانه، پیگیری مسیر کمربند و مدیریت هنرجوها ساخته شده است.",
  actionLabel: "دانلود اپ تک یار",
  fallbackHref: "/#app",
} as const;

export const POST_FAQ_COPY = {
  eyebrow: "پرسش های پرتکرار",
  title: "درباره این مقاله",
} as const;

export const POST_LABELS = {
  backToBlog: "بازگشت به مجله",
  author: "تیم تحریریه تک یار",
  authorNote: "این مقاله در مجله تک یار منتشر شده است.",
  moreArticles: "مقاله های بیشتر",
  tocTitle: "سرفصل ها",
  tocMobileTitle: "سرفصل های این مقاله",
  tocNavLabel: "سرفصل های مقاله",
  tocSectionsSuffix: "بخش",
  tagsLabel: "برچسب ها",
  shareLabel: "اشتراک گذاری",
  shareInPrefix: "اشتراک گذاری در",
  relatedTitle: "مقاله های مرتبط",
  relatedEyebrow: "ادامه خواندن",
  techniqueTitle: "فن مرتبط با این مقاله",
  techniqueEyebrow: "در مرجع فن ها",
  techniqueAction: "باز کردن صفحه فن",
  readTimeSuffix: "دقیقه مطالعه",
  progressLabel: "پیشرفت مطالعه",
} as const;
