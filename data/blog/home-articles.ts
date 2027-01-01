export interface HomeArticle {
  slug: string;
  title: string;
  excerpt: string | null;
  category: string | null;
  readTimeMinutes: number | null;
  coverImage: string | null;
  coverImageAlt: string | null;
}

export const HOME_ARTICLE_FALLBACK: HomeArticle[] = [
  {
    slug: "dollyo-chagi-complete-guide",
    title: "آموزش دولیو چاگی؛ اجرای درست، اشتباه های رایج و برنامه تمرین",
    excerpt: "دولیو چاگی را اصولی یاد بگیرید: اجرای گام به گام، چرخش لگن، چهار اشتباه رایج و تمرین اصلاحی.",
    category: "تکنیک ها",
    readTimeMinutes: 6,
    coverImage: "uploads/2027/01/article-dollyo-chagi.webp",
    coverImageAlt: "تکواندوکار در حال اجرای دولیو چاگی به میت",
  },
  {
    slug: "belt-test-preparation-guide",
    title: "آمادگی آزمون کمربند تکواندو؛ برنامه عملی از چهار هفته قبل تا روز آزمون",
    excerpt: "از گرفتن سرفصل دقیق تا شبیه سازی آزمون و روز آزمون؛ برنامه ای روشن برای آماده شدن بدون عجله.",
    category: "آموزش تکواندو",
    readTimeMinutes: 8,
    coverImage: "uploads/2027/01/article-belt-test.webp",
    coverImageAlt: "هنرجو در آزمون کمربند تکواندو روبه روی مربی",
  },
  {
    slug: "kyorugi-basics-for-beginners",
    title: "اصول کیوروگی برای مبتدی ها؛ امتیاز، فاصله و گارد",
    excerpt: "امتیاز ضربه ها، فاصله درست و گارد امن را بشناسید تا اولین مسابقه را با برنامه وارد شوید.",
    category: "کیوروگی",
    readTimeMinutes: 8,
    coverImage: "uploads/2027/01/article-kyorugi-basics.webp",
    coverImageAlt: "دو تکواندوکار با هوگو در مبارزه کیوروگی",
  },
];
