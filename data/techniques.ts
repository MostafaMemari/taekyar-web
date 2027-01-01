export interface TechniqueItem {
  slug: string;
  name: string;
  korean: string;
  latin: string;
  belt: string;
  level: string;
  uses: string[];
  hint: string;
  image?: string | null;
  imageAlt?: string | null;
  videoUrl?: string | null;
}

export interface TechniquePhase {
  title: string;
  subtitle?: string;
  description: string;
}

export interface TechniqueStep {
  title?: string;
  description: string;
}

export interface TechniqueMistake {
  title: string;
  description?: string;
  fix: string;
  drill?: string;
}

export interface TechniqueDose {
  level: string;
  prescription: string;
}

export interface TechniqueMovement {
  count: string;
  title: string;
  stance: string;
  description: string;
  isNew?: boolean;
}

export interface TechniqueDetail {
  summary: string;
  phases: TechniquePhase[];
  steps: TechniqueStep[];
  coachPoints: string[];
  mistakes: TechniqueMistake[];
  dose: TechniqueDose[];
  doseMetrics?: { value: string; label: string }[];
  doseNote?: string;
  combinations: (string | string[])[];
  combinationsNote?: string;
  mastery: string[];
  related?: { name: string; korean: string; subtitle: string; href: string }[];
  movements?: TechniqueMovement[];
  movementsSource?: string;
}

export interface TechniqueFamilyData {
  seo?: import("@/lib/seo/seo").SeoOverrides | null;
  slug: string;
  name: string;
  korean: string;
  group: string;
  description: string;
  image?: string | null;
  imageAlt?: string | null;
  videoUrl?: string | null;
  items: TechniqueItem[];
}

export const TECHNIQUE_FAMILIES: TechniqueFamilyData[] = [
  {
    slug: "chagi",
    name: "چاگی",
    korean: "차기",
    group: "ضربات پا",
    description:
      "ضربه های پا از آپ چاگی تا پرشی و چرخشی، با تعادل و بازگشت به گارد.",
    items: [
      { slug: "ap-chagi", name: "آپ چاگی", korean: "앞차기", latin: "Ap Chagi", belt: "زرد", level: "مبتدی", uses: ["پومسه", "کیوروگی", "آزمون کمربند"], hint: "ضربه مستقیم از جلو؛ زانو اول بالا می آید، ضربه با پنجه پا و برگشت کامل به جای اول." },
      { slug: "dollyo-chagi", name: "دولیو چاگی", korean: "돌려차기", latin: "Dollyeo Chagi", belt: "سبز", level: "متوسط", uses: ["پومسه", "کیوروگی", "آزمون کمربند"], hint: "ضربه گردشی با روی پا؛ کف پای تکیه گاه می چرخد و گارد دست ها تا آخر حفظ می شود." },
      { slug: "yeop-chagi", name: "یوپ چاگی", korean: "옆차기", latin: "Yeop Chagi", belt: "آبی", level: "متوسط", uses: ["پومسه", "کیوروگی", "آزمون کمربند"], hint: "ضربه پهلو با لبه بیرونی پا؛ بالاتنه صاف و زانو پیش از ضربه جمع می شود." },
      { slug: "huryeo-chagi", name: "هوریو چاگی", korean: "후려차기", latin: "Huryeo Chagi", belt: "قرمز", level: "پیشرفته", uses: ["کیوروگی", "آزمون کمربند"], hint: "چرخش کامل بدن و ضربه با پاشنه؛ نگاه و شانه زودتر از پا می چرخند." },
      { slug: "bandal-chagi", name: "باندال چاگی", korean: "반달차기", latin: "Bandal Chagi", belt: "سبز", level: "مبتدی", uses: ["کیوروگی"], hint: "مسیر هلالی از بیرون به داخل؛ گزینه درست برای فاصله های نزدیک." },
      { slug: "naryo-chagi", name: "ناریو چاگی", korean: "나이차기", latin: "Naeryeo Chagi", belt: "آبی", level: "متوسط", uses: ["کیوروگی", "آزمون کمربند"], hint: "دو ضربه پشت سرهم از پایین به بالا؛ انعطاف ران و تعادل کامل می خواهد." },
      { slug: "dolge-chagi", name: "دولگه چاگی", korean: "걸어차기", latin: "Dolge Chagi", belt: "قرمز", level: "متوسط", uses: ["کیوروگی"], hint: "ضربه قلابی با کف پا از مسیر گردشی بیرون به داخل؛ کوتاه، دقیق و سریع." },
      { slug: "miro-chagi", name: "میرو چاگی", korean: "밀어차기", latin: "Mireo Chagi", belt: "سبز", level: "پیشرفته", uses: ["کیوروگی"], hint: "ضربه هل دهنده با کف پا برای ایجاد فاصله؛ زانو و پا همزمان باز می شوند." },
      { slug: "twit-dollyo-chagi", name: "تویتو دولیو چاگی", korean: "점프돌려차기", latin: "Jumping Dollyeo Chagi", belt: "قرمز", level: "مبتدی", uses: ["کیوروگی"], hint: "دولیو چاگی پرشی؛ زمان بندی فرود و نگه داشتن تعادل نیمه پنهان کلید اجراست." },
      { slug: "bitro-chagi", name: "بیترو چاگی", korean: "돌아차기", latin: "Bitro Chagi", belt: "مشکی", level: "متوسط", uses: ["کیوروگی", "پومسه"], hint: "چرخش کامل روی پای تکیه گاه و ضربه با پاشنه؛ نگاه قبل از بدن می چرخد." },
      { slug: "sewo-an-chagi", name: "سیو آن چاگی", korean: "세워안차기", latin: "Sewo An Chagi", belt: "مشکی", level: "متوسط", uses: ["کیوروگی"], hint: "ضربه برشی از بالا به پایین با لبه پا؛ برای عبور از گارد حریف." },
      { slug: "chimyo-chagi", name: "چیمیو چاگی", korean: "점프차기", latin: "Jumping Chagi", belt: "قرمز", level: "پیشرفته", uses: ["کیوروگی"], hint: "پرش و ضربه همزمان در اوج؛ قدرت پرش و فرود نرم دو شرط اصلی اش است." },
    ],
  },
  {
    slug: "maki",
    name: "ماکی",
    korean: "막기",
    group: "دفاع ها",
    description:
      "دفاع پایین، میانی و بالا با ساعد و لبه دست در پومسه و آزمون.",
    items: [
      { slug: "arae-maki", name: "آرائه ماکی", korean: "아래막기", latin: "Arae Makki", belt: "زرد", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع پایین تنه با ساعد از بالا به پایین؛ شانه رها و مچ سفت." },
      { slug: "eolgul-maki", name: "آپ گولوی ماکی", korean: "얼굴막기", latin: "Eolgul Makki", belt: "سبز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع صورت با ساعد از داخل به بیرون؛ زاویه آرنج ثابت می ماند." },
      { slug: "yeop-maki", name: "یوپ ماکی", korean: "옆막기", latin: "Yeop Makki", belt: "سبز", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع پهلو با ساعد عمودی؛ نگاه به سمت ضربه و نشیمن پاها پهن." },
      { slug: "hansonnal-maki", name: "هانسونال ماکی", korean: "한손날막기", latin: "Hansonnal Makki", belt: "آبی", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع با لبه یک دست؛ دست دیگر همزمان به کمر جمع می شود." },
      { slug: "du-palmok-maki", name: "دو پالموک ماکی", korean: "두팔막기", latin: "Du Palmok Makki", belt: "قرمز", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع با هر دو ساعد جلوی بدن؛ برای ضربه های سنگین رو به جلو." },
      { slug: "gawi-maki", name: "گاوی ماکی", korean: "걸이막기", latin: "Gawi Makki", belt: "آبی", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع ضربدری با لبه دست ها؛ برای خنثی کردن ضربه مستقیم به صورت." },
      { slug: "batangsonnal-maki", name: "باتانگ سونال ماکی", korean: "바탕손날막기", latin: "Batangsonnal Makki", belt: "قرمز", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع با لبه کف دست؛ مسیر کوتاه و تمیز، بدون چرخش اضافه." },
      { slug: "palmok-mireo-maki", name: "پالموک میریو ماکی", korean: "팔목밀어막기", latin: "Palmok Mireo Makki", belt: "قرمز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع هل دهی با ساعد؛ ضربه را منحرف می کند نه اینکه متوقفش کند." },
      { slug: "otgeoreo-maki", name: "اوتگولوی ماکی", korean: "올려막기", latin: "Otgeoreo Makki", belt: "مشکی", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع بالارونده به سمت صورت با باتانگ سونال؛ برای ضربه های از پایین." },
      { slug: "hechyo-maki", name: "هچو ماکی", korean: "헤쳐막기", latin: "Hechyo Makki", belt: "قرمز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "باز کردن گارد حریف با دو دست؛ زمینه ساز ضربه بعدی خودت." },
    ],
  },
  {
    slug: "jirugi",
    name: "جیروگی",
    korean: "지르기",
    group: "ضربه های دست",
    description:
      "مشت، لبه دست و آرنج با قدرت کمر در فرم و مبارزه نزدیک.",
    items: [
      { slug: "ap-jumeok-jirugi", name: "آپ جموکی", korean: "앞주먹지르기", latin: "Ap Jumeok Jirugi", belt: "سفید", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "ضربه مشت مستقیم از کنار کمر؛ شانه بالا نمی آید و بازو کاملا باز نمی شود." },
      { slug: "du-beon-jumeok-jirugi", name: "دوپان جموکی", korean: "두번주먹지르기", latin: "Du Beon Jumeok Jirugi", belt: "سبز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "دو ضربه مشت پشت سرهم؛ اول پایین تنه، بعد صورت." },
      { slug: "yeop-jumeok-jirugi", name: "یوپ جموکی", korean: "옆주먹지르기", latin: "Yeop Jumeok Jirugi", belt: "سبز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "ضربه مشت به پهلو؛ قدرتش از چرخش کمر می آید نه از بازو." },
      { slug: "sonnal-ttaerigi", name: "سونال ته ریگی", korean: "손날때리기", latin: "Sonnal Ttaerigi", belt: "آبی", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "ضربه برش با لبه دست به گردن؛ مچ صاف و مسیر مستقیم." },
      { slug: "me-jumeok-jirugi", name: "می جموکی", korean: "메주먹지르기", latin: "Me Jumeok Jirugi", belt: "آبی", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "ضربه پشت مشت از پایین به بالا به سمت صورت." },
      { slug: "palkup-jirugi", name: "پالکوپی جیروگی", korean: "팔꿈치지르기", latin: "Palkup Jirugi", belt: "قرمز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "ضربه آرنج در فاصله نزدیک؛ از کنار بدن رو به جلو." },
      { slug: "chi-jirugi", name: "چی جیروگی", korean: "내려지르기", latin: "Chi Jirugi", belt: "قرمز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "ضربه مشت رو به پایین؛ در پومسه های ارشد پرتکرار است." },
      { slug: "naryo-ttaerigi", name: "ناریو ته ریگی", korean: "나란히때리기", latin: "Naryo Ttaerigi", belt: "مشکی", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "ضربه برش همزمان با لبه هر دو دست؛ باز هم باز، مچ هر دو صاف." },
    ],
  },
  {
    slug: "poomsae",
    name: "پومسه",
    korean: "품새",
    group: "فرم ها",
    description:
      "فرم های تگوک و دان با مسیر اجرا، ریتم و نکته های آزمون.",
    items: [
      { slug: "taegeuk-il-jang", name: "تگوک ایل جانگ", korean: "태극 1장", latin: "Taegeuk Il Jang", belt: "زرد", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "اولین فرم؛ ترکیب آرائه ماکی و آپ چاگی — آزمون کمربند زرد." },
      { slug: "taegeuk-i-jang", name: "تگوک ای جانگ", korean: "태극 2장", latin: "Taegeuk I Jang", belt: "سبز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دوم تگوک با مشت سطح صورت و آپ چاگی — آزمون کمربند سبز." },
      { slug: "taegeuk-sam-jang", name: "تگوک سام جانگ", korean: "태극 3장", latin: "Taegeuk Sam Jang", belt: "آبی", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "ورود ضربات لبه دست — آزمون کمربند آبی." },
      { slug: "taegeuk-sa-jang", name: "تگوک سا جانگ", korean: "태극 4장", latin: "Taegeuk Sa Jang", belt: "قرمز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "ضربات چاقویی و یوپ چاگی — تقویت تعادل جهت ها." },
      { slug: "taegeuk-oh-jang", name: "تگوک اوه جانگ", korean: "태극 5장", latin: "Taegeuk Oh Jang", belt: "قرمز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "هامونی ماکی و بازگشت های دقیق — آزمون کمربند قرمز." },
      { slug: "taegeuk-yuk-jang", name: "تگوک یوک جانگ", korean: "태극 6장", latin: "Taegeuk Yuk Jang", belt: "مشکی", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "بیترو چاگی و ضربات باز — کنترل کامل گردش بدن." },
      { slug: "taegeuk-chil-jang", name: "تگوک چیل جانگ", korean: "태극 7장", latin: "Taegeuk Chil Jang", belt: "مشکی", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "تیگرمث و ضربات زانو — آزمون کمربند مشکی." },
      { slug: "taegeuk-pal-jang", name: "تگوک پال گانگ", korean: "태극 8장", latin: "Taegeuk Pal Jang", belt: "مشکی", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "جمع بندی هر هشت تگوک — دروازه دان." },
      { slug: "koryo", name: "کوریو", korean: "고려", latin: "Koryo", belt: "مشکی دان ۱", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "اولین فرم دان ها؛ قدم های آهسته و قدرتی با ضربه بالا از پرش." },
      { slug: "keumgang", name: "کومگنگ", korean: "금강", latin: "Keumgang", belt: "مشکی دان ۲", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دان ۲؛ ثبت سنگین و آرام با بلاک الماسی و آپ چاگی تک پا." },
      { slug: "taebaek", name: "تابک", korean: "태백", latin: "Taebaek", belt: "مشکی دان ۳", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دان ۳؛ خطوط بلند و برش های سریع دست." },
      { slug: "pyeongwon", name: "پیونگ وون", korean: "평원", latin: "Pyeongwon", belt: "مشکی دان ۴", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دان ۴؛ حرکت های پیوسته و موجی، نفس کشیده." },
      { slug: "sipjin", name: "سیپ جین", korean: "십진", latin: "Sipjin", belt: "مشکی دان ۵", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دان ۵؛ ترکیب نرمی و قدرت، اجرای دوتایی حرکت ها." },
      { slug: "jitae", name: "جیتو", korean: "지태", latin: "Jitae", belt: "مشکی دان ۶", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دان ۶؛ زمین و آتش — پرش ها و ضربه های سنگین." },
      { slug: "cheonkwon", name: "چونگ مو", korean: "천무", latin: "Cheonkwon", belt: "مشکی دان ۷", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دان ۷؛ ضربات هوایی و چرخش های پیوسته پا." },
      { slug: "hansoo", name: "هانسو", korean: "한수", latin: "Hansoo", belt: "مشکی دان ۸", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دان ۸؛ آب — دفاع های نرم و کنترل فاصله." },
      { slug: "ilyeo", name: "ایلیو", korean: "일여", latin: "Ilyeo", belt: "مشکی دان ۹", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دان ۹؛ یکپارچگی بدن و ذهن — آخرین ایستگاه فرم ها." },
    ],
  },
  {
    slug: "seogi",
    name: "سوگی",
    korean: "서기",
    group: "ایستادن ها",
    description:
      "طول قدم، جهت پنجه و مرکز ثقل درست، پایه تعادل همه فن ها.",
    items: [
      { slug: "moa-seogi", name: "موآ سوگی", korean: "모아서기", latin: "Moa Seogi", belt: "سفید", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "پاها کنار هم و پنجه ها رو به جلو؛ نقطه شروع و پایان بسیاری از فرم ها." },
      { slug: "ap-seogi", name: "آپ سوگی", korean: "앞서기", latin: "Ap Seogi", belt: "زرد", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "قدم کوتاه رو به جلو با وزن متعادل روی هر دو پا." },
      { slug: "ap-kubi-seogi", name: "آپ کوبی سوگی", korean: "앞굽이서기", latin: "Ap Kubi Seogi", belt: "زرد", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "قدم بلند، زانوی جلو خم و پای عقب کشیده؛ پایه ضربه های قدرتی." },
      { slug: "dwit-kubi-seogi", name: "تویت کوبی سوگی", korean: "뒷굽이서기", latin: "Dwit Kubi Seogi", belt: "سبز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "بیشتر وزن روی پای عقب تا پای جلو برای ضربه سریع آزاد بماند." },
      { slug: "juchum-seogi", name: "جوچوم سوگی", korean: "주춤서기", latin: "Juchum Seogi", belt: "سبز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "ایستادن اسب سوار با زانوهای خم و تنه صاف؛ تمرین قدرت و تعادل." },
      { slug: "beom-seogi", name: "بئوم سوگی", korean: "범서기", latin: "Beom Seogi", belt: "آبی", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "وزن روی پای عقب و پنجه پای جلو سبک روی زمین، آماده جابه جایی." },
      { slug: "hakdari-seogi", name: "هاکداری سوگی", korean: "학다리서기", latin: "Hakdari Seogi", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "ایستادن روی یک پا با پای دیگر چسبیده به زانو؛ تعادل و تمرکز بالا می خواهد." },
      { slug: "naranhi-seogi", name: "نارانهی سوگی", korean: "나란히서기", latin: "Naranhi Seogi", belt: "سفید", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "پاها به عرض شانه و موازی؛ وضعیت آماده باش آغاز تمرین." },
    ],
  }
];

export const TECHNIQUE_FAMILY_CARD_TITLES: Record<string, string> = {
  chagi: "چاگی (ضربه های پا)",
  maki: "ماکی (دفاع ها)",
  jirugi: "جیروگی (ضربه های دست)",
  seogi: "سوگی (نشست ها)",
  poomsae: "پومسه (فرم های تکواندو)",
};

export const TECHNIQUE_CARD_TEXT = {
  beltLabel: "کمربند",
  levelLabel: "سطح",
  fullPageLabel: "صفحه کامل فن",
  familyLinkLabel: "دیدن فن های",
  formGroup: "فرم ها",
  formUnit: "فرم",
  techniqueUnit: "فن",
};

export const TECHNIQUE_EXPLORER_TEXT = {
  searchLabel: "جستجوی فن",
  clearSearchLabel: "پاک کردن جستجو",
  beltLabel: "کمربند",
  levelLabel: "سطح",
  allLabel: "همه",
  resetLabel: "حذف جستجو و فیلترها",
  resultCountLabel: "فن پیدا شد",
  searchableCountLabel: "فن در این مرجع قابل جستجو است",
  waitingTitle: "نام فن را بنویس",
  waitingDescription:
    "با نام فارسی، نام کره ای یا نام لاتین جستجو کن تا فن مورد نظرت از میان همه خانواده ها پیدا شود.",
  emptyTitle: "فنی با این جستجو پیدا نشد",
  emptyDescription: "املای نام را بررسی کن یا جستجو و فیلترها را حذف کن تا همه فن ها دوباره دیده شوند.",
};

export const TECHNIQUES_PAGE = {
  eyebrow: "مرجع تک یار",
  title: "دانشنامه فن های تکواندو",
  description:
    "فن ها و فرم های تکواندو به زبان فارسی؛ هر فن با نام کره ای، نام لاتین، کمربند، سطح و نکته اجرا. خانواده مورد نظرت را انتخاب کن یا مستقیم نام فن را جستجو کن.",
  stats: [
    { label: "خانواده فن" },
    { label: "فن و فرم" },
    { label: "سطح آموزشی" },
  ],
  familiesHead: {
    eyebrow: "خانواده ها",
    title: "از خانواده فن شروع کن",
    description: "هر خانواده یک دسته از فن های هم مسیر است؛ وارد خانواده شو تا فن هایش را با جستجو و فیلتر ببینی.",
  },
  searchHead: {
    eyebrow: "جستجوی سریع",
    title: "جستجو در همه فن ها",
    description: "اگر نام فن را می دانی، لازم نیست خانواده اش را حدس بزنی؛ همین جا پیدایش کن.",
  },
  searchPlaceholder: "نام فارسی، کره ای یا لاتین فن",
  note: {
    title: "کجا این فن ها به کارت نمی آید",
    description:
      "اگر ورزشکار رقابتی هستی و مربی حضوری داری، نسخه او بر هرچیزی که اینجا می خوانی مقدم است. اگر آسیب فعال یا محدودیت حرکتی داری، اول تکلیفت با پزشک روشن شود؛ تک یار برای شروع درست و ادامه منظم ساخته شده، نه جایگزین نظر متخصص.",
  },
  cta: {
    title: "در مجله تک یار بیشتر بخوان",
    description: "مقاله های آموزشی و نکته های تمرینی تکواندو در مجله تک یار منتشر می شود.",
    label: "رفتن به مجله",
    href: "/blog",
  },
};

export const TECHNIQUE_FAMILY_PAGE = {
  allChip: "همه فن ها",
  chipsLabel: "خانواده های فن",
  listHead: {
    eyebrow: "فن های خانواده",
    titlePrefix: "فن های",
    description: "با نام فن جستجو کن یا بر اساس کمربند و سطح فیلتر بگیر؛ هر کارت به صفحه کامل همان فن می رود.",
  },
  searchPlaceholder: "نام فارسی، کره ای یا لاتین فن",
  stats: [
    { label: "فن در این خانواده" },
    { label: "کمربند" },
    { label: "سطح آموزشی" },
  ],
  previousFamilyLabel: "خانواده قبلی",
  nextFamilyLabel: "خانواده بعدی",
  descriptionFallback: "فن های این خانواده با نکته اجرا؛ برای آموزش کامل، مجله تک یار را ببین.",
  magazineCta: {
    title: "آموزش کامل تر در مجله تک یار",
    description: "در مجله تک یار مقاله های آموزشی و نکته های تمرینی تکواندو منتشر می شود.",
    label: "رفتن به مجله",
  },
};
