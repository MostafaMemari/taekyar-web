import { SPACE_BELTS } from "./space";

export interface BeltPageData {
  slug: string;
  name: string;
  color: string;
  poomsae: string;
  goal: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  learningPathTitle: string;
  learningPathDescription: string;
  faq: readonly { question: string; answer: string }[];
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

const BELT_SEO: Record<(typeof BELT_SLUGS)[number], Pick<BeltPageData, "seoTitle" | "seoDescription" | "keywords" | "learningPathTitle" | "learningPathDescription" | "faq">> = {
  white: {
    seoTitle: "کمربند سفید تکواندو و فرم یک تگوک ایل جانگ",
    seoDescription: "کمربند سفید تکواندو از فرم یک تگوک ایل جانگ شروع می شود. فن های پایه، مسیر یادگیری و شرط دو ماه تمرین برای گرفتن کمربند زرد را در تک یار ببینید.",
    keywords: "کمربند سفید تکواندو, فرم یک تکواندو, تگوک ایل جانگ, آزمون کمربند زرد, فن های کمربند سفید, آپ چاگی, آره ماکی",
    learningPathTitle: "مسیر یادگیری کمربند سفید تا آزمون کمربند زرد",
    learningPathDescription: "از فرم یک شروع کنید و هر فن را جدا تمرین کنید. برای گرفتن کمربند زرد باید دو ماه بگذرد و اجرای فرم یک و فن های پایه در آزمون درست و پیوسته باشد.",
    faq: [
      { question: "کمربند سفید تکواندو کدام فرم را یاد می گیرد؟", answer: "کمربند سفید فرم یک، یعنی تگوک ایل جانگ را یاد می گیرد. این فرم هجده حرکت دارد و با آپ سوگی، آپ کوبی سوگی، سه دفاع اصلی، مشت وسط و آپ چاگی ساخته شده است." },
      { question: "برای گرفتن کمربند زرد چقدر باید تمرین کرد؟", answer: "برای گرفتن کمربند زرد باید دو ماه از شروع تمرین با کمربند سفید بگذرد. گذشت دو ماه به تنهایی کافی نیست و هنرجو باید در آزمون، فرم یک و فن های پایه این مرحله را درست اجرا کند." },
      { question: "فن های اصلی کمربند سفید چیست؟", answer: "آپ چاگی، آره ماکی، مومتونگ آن ماکی، اولگول ماکی، مومتونگ جیروگی، آپ سوگی و آپ کوبی سوگی فن های اصلی این مرحله در فرم یک هستند." },
    ],
  },
  yellow: {
    seoTitle: "کمربند زرد تکواندو و فرم دو تگوک ای جانگ",
    seoDescription: "کمربند زرد تکواندو فرم دو تگوک ای جانگ را یاد می گیرد و فرم یک را برای آزمون مرور می کند.",
    keywords: "کمربند زرد تکواندو, فرم دو تکواندو, تگوک ای جانگ, آزمون کمربند زرد",
    learningPathTitle: "مسیر یادگیری کمربند زرد",
    learningPathDescription: "فرم دو را پس از تسلط بر فرم یک یاد بگیرید و اجرای هر دو فرم را برای آزمون مرور کنید.",
    faq: [],
  },
  green: {
    seoTitle: "کمربند سبز تکواندو و فرم سه و چهار",
    seoDescription: "کمربند سبز تکواندو فرم سه تگوک سام جانگ و فرم چهار تگوک سا جانگ را یاد می گیرد.",
    keywords: "کمربند سبز تکواندو, فرم سه تکواندو, فرم چهار تکواندو, تگوک سام جانگ, تگوک سا جانگ",
    learningPathTitle: "مسیر یادگیری کمربند سبز",
    learningPathDescription: "فرم سه و چهار را با مرور فرم های قبلی تمرین کنید تا اجرای شما برای آزمون پیوسته و دقیق شود.",
    faq: [],
  },
  blue: {
    seoTitle: "کمربند آبی تکواندو و فرم پنج و شش",
    seoDescription: "کمربند آبی تکواندو فرم پنج تگوک او جانگ و فرم شش تگوک یوک جانگ را یاد می گیرد.",
    keywords: "کمربند آبی تکواندو, فرم پنج تکواندو, فرم شش تکواندو, تگوک او جانگ, تگوک یوک جانگ",
    learningPathTitle: "مسیر یادگیری کمربند آبی",
    learningPathDescription: "فرم پنج و شش را با دقت در مسیر حرکت و تعادل تمرین کنید و فرم های قبلی را از دست ندهید.",
    faq: [],
  },
  red: {
    seoTitle: "کمربند قرمز تکواندو و فرم هفت و هشت",
    seoDescription: "کمربند قرمز تکواندو فرم هفت تگوک چیل جانگ و فرم هشت تگوک پال جانگ را یاد می گیرد و برای آزمون پوم یک و دان یک آماده می شود.",
    keywords: "کمربند قرمز تکواندو, فرم هفت تکواندو, فرم هشت تکواندو, تگوک چیل جانگ, تگوک پال جانگ",
    learningPathTitle: "مسیر یادگیری کمربند قرمز",
    learningPathDescription: "فرم هفت و هشت را کامل کنید و همه فرم های تگوک را برای آزمون پوم یک و دان یک مرور کنید.",
    faq: [],
  },
  black: {
    seoTitle: "کمربند مشکی تکواندو و آزمون پوم یک و دان یک",
    seoDescription: "در آزمون پوم یک و دان یک تکواندو، فرم هفت تگوک چیل جانگ و فرم هشت تگوک پال جانگ اجرا می شود.",
    keywords: "کمربند مشکی تکواندو, آزمون دان یک, پوم یک, تگوک چیل جانگ, تگوک پال جانگ",
    learningPathTitle: "مسیر آزمون پوم یک و دان یک",
    learningPathDescription: "فرم هفت و هشت را با اجرای دقیق همه فرم های تگوک برای آزمون آماده کنید.",
    faq: [],
  },
};

export const BELT_PAGES: BeltPageData[] = SPACE_BELTS.map((belt, index) => ({
  slug: BELT_SLUGS[index],
  name: belt.name,
  color: belt.color,
  poomsae: belt.poomsae,
  goal: belt.desc,
  ...BELT_SEO[BELT_SLUGS[index]],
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
  faqTitle: "پرسش های رایج این مرحله",
  formLinkLabel: "آموزش کامل فرم یک، تگوک ایل جانگ",
  techniqueLinkPrefix: "آموزش",
};
