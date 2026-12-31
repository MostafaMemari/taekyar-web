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
}

export interface TechniqueFamilyData {
  slug: string;
  name: string;
  korean: string;
  group: string;
  description: string;
  items: TechniqueItem[];
}

export const TECHNIQUE_FAMILIES: TechniqueFamilyData[] = [
  {
    slug: "chagi",
    name: "چاگی",
    korean: "차기",
    group: "ضربات پا",
    description:
      "هویت اصلی تکواندو؛ خانواده بزرگ ضربات پا که هر کمربند چند تای جدید به آن اضافه می‌کند. تعادل، بازگشت کامل پا و چرخش درست کف پای تکیه‌گاه، سه رکن اجرای هر چاگی است.",
    items: [
      { slug: "ap-chagi", name: "آپ چاگی", korean: "앞차기", latin: "Ap Chagi", belt: "زرد", level: "مبتدی", uses: ["پومسه", "کیوروگی", "آزمون کمربند"], hint: "ضربه مستقیم از جلو؛ زانو اول بالا می‌آید، ضربه با پنجه پا و برگشت کامل به جای اول." },
      { slug: "dollyo-chagi", name: "دولیو چاگی", korean: "돌려차기", latin: "Dollyeo Chagi", belt: "سبز", level: "متوسط", uses: ["پومسه", "کیوروگی", "آزمون کمربند"], hint: "ضربه گردشی با روی پا؛ کف پای تکیه‌گاه می‌چرخد و گارد دست‌ها تا آخر حفظ می‌شود." },
      { slug: "yeop-chagi", name: "یوپ چاگی", korean: "옆차기", latin: "Yeop Chagi", belt: "آبی", level: "متوسط", uses: ["پومسه", "کیوروگی", "آزمون کمربند"], hint: "ضربه پهلو با لبه بیرونی پا؛ بالاتنه صاف و زانو پیش از ضربه جمع می‌شود." },
      { slug: "huryeo-chagi", name: "هوریو چاگی", korean: "후려차기", latin: "Huryeo Chagi", belt: "قرمز", level: "پیشرفته", uses: ["کیوروگی", "آزمون کمربند"], hint: "چرخش کامل بدن و ضربه با پاشنه؛ نگاه و شانه زودتر از پا می‌چرخند." },
      { slug: "bandal-chagi", name: "باندال چاگی", korean: "반달차기", latin: "Bandal Chagi", belt: "سبز", level: "مبتدی", uses: ["کیوروگی"], hint: "مسیر هلالی از بیرون به داخل؛ گزینه درست برای فاصله‌های نزدیک." },
      { slug: "naryo-chagi", name: "ناریو چاگی", korean: "나이차기", latin: "Naeryeo Chagi", belt: "آبی", level: "متوسط", uses: ["کیوروگی", "آزمون کمربند"], hint: "دو ضربه پشت‌سرهم از پایین به بالا؛ انعطاف ران و تعادل کامل می‌خواهد." },
      { slug: "dolge-chagi", name: "دولگه چاگی", korean: "걸어차기", latin: "Dolge Chagi", belt: "قرمز", level: "متوسط", uses: ["کیوروگی"], hint: "ضربه قلابی با کف پا از مسیر گردشی بیرون‌به‌داخل؛ کوتاه، دقیق و سریع." },
      { slug: "miro-chagi", name: "میرو چاگی", korean: "밀어차기", latin: "Mireo Chagi", belt: "سبز", level: "پیشرفته", uses: ["کیوروگی"], hint: "ضربه هل‌دهنده با کف پا برای ایجاد فاصله؛ زانو و پا همزمان باز می‌شوند." },
      { slug: "twit-dollyo-chagi", name: "تویتو دولیو چاگی", korean: "점프돌려차기", latin: "Jumping Dollyeo Chagi", belt: "قرمز", level: "مبتدی", uses: ["کیوروگی"], hint: "دولیو چاگی پرشی؛ زمان‌بندی فرود و نگه‌داشتن تعادل نیمه‌پنهان کلید اجراست." },
      { slug: "bitro-chagi", name: "بیترو چاگی", korean: "돌아차기", latin: "Bitro Chagi", belt: "مشکی", level: "متوسط", uses: ["کیوروگی", "پومسه"], hint: "چرخش کامل روی پای تکیه‌گاه و ضربه با پاشنه؛ نگاه قبل از بدن می‌چرخد." },
      { slug: "sewo-an-chagi", name: "سیو آن چاگی", korean: "세워안차기", latin: "Sewo An Chagi", belt: "مشکی", level: "متوسط", uses: ["کیوروگی"], hint: "ضربه برشی از بالا به پایین با لبه پا؛ برای عبور از گارد حریف." },
      { slug: "chimyo-chagi", name: "چیمیو چاگی", korean: "점프차기", latin: "Jumping Chagi", belt: "قرمز", level: "پیشرفته", uses: ["کیوروگی"], hint: "پرش و ضربه همزمان در اوج؛ قدرت پرش و فرود نرم دو شرط اصلی‌اش است." },
    ],
  },
  {
    slug: "maki",
    name: "ماکی",
    korean: "막기",
    group: "دفاع‌ها",
    description:
      "دفاع‌های ساعد، لبه دست و تن؛ زاویه درست و سفت‌کردن مچ، تفاوت دفاع آموزشی و دفاع واقعی است. هر ماکی در پومسه‌ها و دفاع شخصی جای مشخص خودش را دارد.",
    items: [
      { slug: "arae-maki", name: "آرائه ماکی", korean: "아래막기", latin: "Arae Makki", belt: "زرد", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع پایین‌تنه با ساعد از بالا به پایین؛ شانه رها و مچ سفت." },
      { slug: "eolgul-maki", name: "آپ گولوی ماکی", korean: "얼굴막기", latin: "Eolgul Makki", belt: "سبز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع صورت با ساعد از داخل به بیرون؛ زاویه آرنج ثابت می‌ماند." },
      { slug: "yeop-maki", name: "یوپ ماکی", korean: "옆막기", latin: "Yeop Makki", belt: "سبز", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع پهلو با ساعد عمودی؛ نگاه به سمت ضربه و نشیمن پاها پهن." },
      { slug: "hansonnal-maki", name: "هانسونال ماکی", korean: "한손날막기", latin: "Hansonnal Makki", belt: "آبی", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع با لبه یک دست؛ دست دیگر همزمان به کمر جمع می‌شود." },
      { slug: "du-palmok-maki", name: "دو پالموک ماکی", korean: "두팔막기", latin: "Du Palmok Makki", belt: "قرمز", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع با هر دو ساعد جلوی بدن؛ برای ضربه‌های سنگین رو به جلو." },
      { slug: "gawi-maki", name: "گاوی ماکی", korean: "걸이막기", latin: "Gawi Makki", belt: "آبی", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع ضربدری با لبه دست‌ها؛ برای خنثی‌کردن ضربه مستقیم به صورت." },
      { slug: "batangsonnal-maki", name: "باتانگ‌سونال ماکی", korean: "바탕손날막기", latin: "Batangsonnal Makki", belt: "قرمز", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع با لبه کف دست؛ مسیر کوتاه و تمیز، بدون چرخش اضافه." },
      { slug: "palmok-mireo-maki", name: "پالموک میریو ماکی", korean: "팔목밀어막기", latin: "Palmok Mireo Makki", belt: "قرمز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع هل‌دهی با ساعد؛ ضربه را منحرف می‌کند نه اینکه متوقفش کند." },
      { slug: "otgeoreo-maki", name: "اوتگولوی ماکی", korean: "올려막기", latin: "Otgeoreo Makki", belt: "مشکی", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع بالارونده به سمت صورت با باتانگ‌سونال؛ برای ضربه‌های از پایین." },
      { slug: "hechyo-maki", name: "هچو ماکی", korean: "헤쳐막기", latin: "Hechyo Makki", belt: "قرمز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "باز کردن گارد حریف با دو دست؛ زمینه‌ساز ضربه بعدی خودت." },
    ],
  },
  {
    slug: "jirugi",
    name: "جیروگی",
    korean: "지르기",
    group: "ضربات دست",
    description:
      "ضربات مشت، لبه دست و آرنج؛ از جای درست شروع می‌شوند: کمر و نشیمن، نه شانه. پایه پومسه و دفاع شخصی همین خانواده است.",
    items: [
      { slug: "ap-jumeok-jirugi", name: "آپ جموکی", korean: "앞주먹지르기", latin: "Ap Jumeok Jirugi", belt: "سفید", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "ضربه مشت مستقیم از کنار کمر؛ شانه بالا نمی‌آید و بازو کاملاً باز نمی‌شود." },
      { slug: "du-beon-jumeok-jirugi", name: "دوپان جموکی", korean: "두번주먹지르기", latin: "Du Beon Jumeok Jirugi", belt: "سبز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "دو ضربه مشت پشت‌سرهم؛ اول پایین‌تنه، بعد صورت." },
      { slug: "yeop-jumeok-jirugi", name: "یوپ جموکی", korean: "옆주먹지르기", latin: "Yeop Jumeok Jirugi", belt: "سبز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "ضربه مشت به پهلو؛ قدرتش از چرخش کمر می‌آید نه از بازو." },
      { slug: "sonnal-ttaerigi", name: "سونال ته‌ریگی", korean: "손날때리기", latin: "Sonnal Ttaerigi", belt: "آبی", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "ضربه برش با لبه دست به گردن؛ مچ صاف و مسیر مستقیم." },
      { slug: "me-jumeok-jirugi", name: "می‌جموکی", korean: "메주먹지르기", latin: "Me Jumeok Jirugi", belt: "آبی", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "ضربه پشت مشت از پایین به بالا به سمت صورت." },
      { slug: "palkup-jirugi", name: "پالکوپی جیروگی", korean: "팔꿈치지르기", latin: "Palkup Jirugi", belt: "قرمز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "ضربه آرنج در فاصله نزدیک؛ از کنار بدن رو به جلو." },
      { slug: "chi-jirugi", name: "چی جیروگی", korean: "내려지르기", latin: "Chi Jirugi", belt: "قرمز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "ضربه مشت رو به پایین؛ در پومسه‌های ارشد پرتکرار است." },
      { slug: "naryo-ttaerigi", name: "ناریو ته‌ریگی", korean: "나란히때리기", latin: "Naryo Ttaerigi", belt: "مشکی", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "ضربه برش همزمان با لبه هر دو دست؛ باز هم باز، مچ هر دو صاف." },
    ],
  },
  {
    slug: "poomsae",
    name: "پومسه",
    korean: "품새",
    group: "فرم‌ها",
    description:
      "هشت تگوک و نُه فرم ارشد؛ ردیف درست فن‌ها با نفس و ریتم. پومسه آیینه پیشرفت هر کمربند است و در آزمون‌ها دقیقاً سر جایش بررسی می‌شود.",
    items: [
      { slug: "taegeuk-il-jang", name: "تگوک ایل جانگ", korean: "태극 1장", latin: "Taegeuk Il Jang", belt: "زرد", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "اولین فرم؛ ترکیب آرائه ماکی و آپ چاگی — آزمون کمربند زرد." },
      { slug: "taegeuk-i-jang", name: "تگوک ای جانگ", korean: "태극 2장", latin: "Taegeuk I Jang", belt: "سبز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "ادامه تگوک با یوپ ماکی و دولیو چاگی — آزمون کمربند سبز." },
      { slug: "taegeuk-sam-jang", name: "تگوک سام جانگ", korean: "태극 3장", latin: "Taegeuk Sam Jang", belt: "آبی", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "ورود ضربات لبه دست — آزمون کمربند آبی." },
      { slug: "taegeuk-sa-jang", name: "تگوک سا جانگ", korean: "태극 4장", latin: "Taegeuk Sa Jang", belt: "قرمز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "ضربات چاقویی و یوپ چاگی — تقویت تعادل جهت‌ها." },
      { slug: "taegeuk-oh-jang", name: "تگوک اوه جانگ", korean: "태극 5장", latin: "Taegeuk Oh Jang", belt: "قرمز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "هامونی ماکی و بازگشت‌های دقیق — آزمون کمربند قرمز." },
      { slug: "taegeuk-yuk-jang", name: "تگوک یوک جانگ", korean: "태극 6장", latin: "Taegeuk Yuk Jang", belt: "مشکی", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "بیترو چاگی و ضربات باز — کنترل کامل گردش بدن." },
      { slug: "taegeuk-chil-jang", name: "تگوک چیل جانگ", korean: "태극 7장", latin: "Taegeuk Chil Jang", belt: "مشکی", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "تیگرمث و ضربات زانو — آزمون کمربند مشکی." },
      { slug: "taegeuk-pal-jang", name: "تگوک پال‌گانگ", korean: "태극 8장", latin: "Taegeuk Pal Jang", belt: "مشکی", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "جمع‌بندی هر هشت تگوک — دروازه دان." },
      { slug: "koryo", name: "کوریو", korean: "고려", latin: "Koryo", belt: "مشکی دان ۱", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "اولین فرم دان‌ها؛ قدم‌های آهسته و قدرتی با ضربه بالا از پرش." },
      { slug: "keumgang", name: "کومگنگ", korean: "금강", latin: "Keumgang", belt: "مشکی دان ۲", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دان ۲؛ ثبت سنگین و آرام با بلاک الماسی و آپ چاگی تک‌پا." },
      { slug: "taebaek", name: "تابک", korean: "태백", latin: "Taebaek", belt: "مشکی دان ۳", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دان ۳؛ خطوط بلند و برش‌های سریع دست." },
      { slug: "pyeongwon", name: "پیونگ‌وون", korean: "평원", latin: "Pyeongwon", belt: "مشکی دان ۴", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دان ۴؛ حرکت‌های پیوسته و موجی، نفس کشیده." },
      { slug: "sipjin", name: "سیپ‌جین", korean: "십진", latin: "Sipjin", belt: "مشکی دان ۵", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دان ۵؛ ترکیب نرمی و قدرت، اجرای دوتایی حرکت‌ها." },
      { slug: "jitae", name: "جیتو", korean: "지태", latin: "Jitae", belt: "مشکی دان ۶", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دان ۶؛ زمین و آتش — پرش‌ها و ضربه‌های سنگین." },
      { slug: "cheonkwon", name: "چونگ‌مو", korean: "천무", latin: "Cheonkwon", belt: "مشکی دان ۷", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دان ۷؛ ضربات هوایی و چرخش‌های پیوسته پا." },
      { slug: "hansoo", name: "هانسو", korean: "한수", latin: "Hansoo", belt: "مشکی دان ۸", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دان ۸؛ آب — دفاع‌های نرم و کنترل فاصله." },
      { slug: "ilyeo", name: "ایلیو", korean: "일여", latin: "Ilyeo", belt: "مشکی دان ۹", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دان ۹؛ یکپارچگی بدن و ذهن — آخرین ایستگاه فرم‌ها." },
    ],
  },
  {
    slug: "seogi",
    name: "سوگی",
    korean: "서기",
    group: "ایستادن‌ها",
    description:
      "پایه همه فن‌ها؛ طول و عرض قدم، جهت پنجه و مرکز ثقل در هر ایستادن مشخص است. ایستادن درست، ضربه و دفاع بعدی را سریع‌تر و امن‌تر می‌کند.",
    items: [
      { slug: "moa-seogi", name: "موآ سوگی", korean: "모아서기", latin: "Moa Seogi", belt: "سفید", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "پاها کنار هم و پنجه‌ها رو به جلو؛ نقطه شروع و پایان بسیاری از فرم‌ها." },
      { slug: "ap-seogi", name: "آپ سوگی", korean: "앞서기", latin: "Ap Seogi", belt: "زرد", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "قدم کوتاه رو به جلو با وزن متعادل روی هر دو پا." },
      { slug: "ap-kubi-seogi", name: "آپ کوبی سوگی", korean: "앞굽이서기", latin: "Ap Kubi Seogi", belt: "زرد", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "قدم بلند، زانوی جلو خم و پای عقب کشیده؛ پایه ضربه‌های قدرتی." },
      { slug: "dwit-kubi-seogi", name: "تویت کوبی سوگی", korean: "뒷굽이서기", latin: "Dwit Kubi Seogi", belt: "سبز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "بیشتر وزن روی پای عقب تا پای جلو برای ضربه سریع آزاد بماند." },
      { slug: "juchum-seogi", name: "جوچوم سوگی", korean: "주춤서기", latin: "Juchum Seogi", belt: "سبز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "ایستادن اسب‌سوار با زانوهای خم و تنه صاف؛ تمرین قدرت و تعادل." },
      { slug: "beom-seogi", name: "بئوم سوگی", korean: "범서기", latin: "Beom Seogi", belt: "آبی", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "وزن روی پای عقب و پنجه پای جلو سبک روی زمین، آماده جابه‌جایی." },
      { slug: "hakdari-seogi", name: "هاکداری سوگی", korean: "학다리서기", latin: "Hakdari Seogi", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "ایستادن روی یک پا با پای دیگر چسبیده به زانو؛ تعادل و تمرکز بالا می‌خواهد." },
      { slug: "naranhi-seogi", name: "نارانهی سوگی", korean: "나란히서기", latin: "Naranhi Seogi", belt: "سفید", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "پاها به عرض شانه و موازی؛ وضعیت آماده‌باش آغاز تمرین." },
    ],
  }
];

export const TECHNIQUES_PAGE = {
  title: "دانشنامه فن‌های تکواندو",
  description:
    "مرجع فن‌های رسمی تکواندو به زبان فارسی؛ هر فن با اسم کره‌ای، نکته اجرا و خانواده‌اش. برای شروع، خانواده‌ات را انتخاب کن.",
  stats: [
    { label: "خانواده فن" },
    { label: "فن و فرم" },
    { label: "آزمون کمربند" },
  ],
  note: {
    title: "کجا این فن‌ها به کارت نمی‌آید",
    description:
      "اگر ورزشکار رقابتی هستی و مربی حضوری داری، نسخه او بر هرچیزی که اینجا می‌خوانی مقدم است. اگر آسیب فعال یا محدودیت حرکتی داری، اول تکلیفت با پزشک روشن شود؛ تک یار برای شروع درست و ادامه منظم ساخته شده، نه جایگزین نظر متخصص.",
  },
  ctaLabel: "مقاله‌های آموزشی در بلاگ",
  ctaHref: "/blog",
};

export const TECHNIQUE_FAMILY_PAGE = {
  allChip: "همه فن‌ها",
  descriptionFallback: "فن‌های این خانواده با نکته اجرا؛ برای آموزش کامل، بخش تکنیک‌های بلاگ را ببین.",
  captionLead: "دنبال آموزش کامل‌تری؟",
  captionLinkLabel: "در بخش تکنیک‌های بلاگ",
  captionRest: "مقاله‌های آموزشی و نکته‌های تمرینی منتشر می‌شود.",
};

export const TECHNIQUE_DETAILS: Record<string, TechniqueDetail> = {
  "chagi/dollyo-chagi": {
    summary:
      "دولیو چاگی ضربه گردشی اصلی تکواندو است؛ قدرت آن از چرخش لگن و کف پای تکیه‌گاه می‌آید، نه فقط از باز شدن زانو. با روی پا به هدف می‌زنی و بدون افتادن به گارد برمی‌گردی.",
    phases: [
      { title: "آماده‌سازی", description: "از گارد، زانوی پای ضربه را به سمت هدف بالا بیاور و دست‌ها را جلوی صورت و بدن نگه دار." },
      { title: "چرخش", description: "کف پای تکیه‌گاه را روی پنجه بچرخان تا لگن و شانه هم‌جهت با مسیر ضربه شوند." },
      { title: "ضربه", description: "ساق را سریع باز کن و با روی پا به هدف بزن؛ زانو در لحظه برخورد کاملاً قفل نمی‌شود." },
      { title: "بازگشت", description: "پا را از همان مسیر جمع کن و در گارد فرود بیا؛ بازگشت بخشی از فن است، نه حرکت اضافه." },
    ],
    steps: [
      { description: "در گارد بایست، وزن را سبک روی پنجه‌ها نگه دار و نگاهت روی هدف باشد." },
      { description: "زانوی پای ضربه را بالا بیاور؛ ران تقریباً موازی زمین و ساق جمع باشد." },
      { description: "پای تکیه‌گاه را بچرخان و لگن را به سمت هدف باز کن." },
      { description: "ساق را شلاقی باز کن و با روی پا ضربه بزن." },
      { description: "بلافاصله زانو را جمع کن و پا را به جای اول برگردان." },
      { description: "با گارد کامل و تعادل ثابت، آماده حرکت بعدی باش." },
    ],
    coachPoints: [
      "چرخش کف پای تکیه‌گاه را قبل از باز شدن ساق کامل کن.",
      "دست مخالف را پایین نینداز؛ گارد تا پایان بازگشت حفظ شود.",
      "اول مسیر و تعادل را درست کن، بعد ارتفاع و قدرت را بالا ببر.",
      "ضربه را با روی پا بزن، نه با انگشتان پا.",
    ],
    mistakes: [
      { title: "نچرخیدن پای تکیه‌گاه", fix: "پاشنه را بلند کن و روی پنجه بچرخ تا فشار از زانو برداشته شود.", drill: "ده تکرار آهسته فقط با چرخش و بالا آوردن زانو، بدون ضربه." },
      { title: "افتادن دست‌ها هنگام ضربه", fix: "دست‌ها را در قاب صورت نگه دار و با هر بازگشت، گارد را چک کن.", drill: "ضربه به میت با توپ سبک بین دست و چانه، سه ست هشت‌تایی." },
      { title: "برنگشتن پا به گارد", fix: "بعد از برخورد، زانو را جمع کن و مسیر برگشت را مثل مسیر رفت تمرین کن.", drill: "ضربه و مکث یک‌ثانیه‌ای در گارد، چهار ست شش‌تایی هر پا." },
      { title: "خم شدن بیش از حد تنه", fix: "تنه را تقریباً صاف نگه دار و ارتفاع ضربه را موقتاً پایین‌تر بیاور.", drill: "ضربه به هدف هم‌سطح کمر با تمرکز بر صاف ماندن شانه‌ها." },
    ],
    dose: [
      { level: "مبتدی", prescription: "۳ ست × ۸ تکرار هر پا، استراحت ۶۰ ثانیه" },
      { level: "متوسط", prescription: "۴ ست × ۱۲ تکرار هر پا روی میت، استراحت ۴۵ ثانیه" },
      { level: "رقابتی", prescription: "۶ ست × ۲۰ ثانیه سرعت بیشینه، استراحت ۴۰ ثانیه" },
    ],
    combinations: ["آپ چاگی + دولیو چاگی", "باندال چاگی + دولیو چاگی", "دولیو چاگی + ناریو چاگی", "میرو چاگی + دولیو چاگی"],
    mastery: [
      "بدون از دست دادن تعادل، هر دو پا را اجرا می‌کنم.",
      "کف پای تکیه‌گاه کامل می‌چرخد و زانو درد نمی‌گیرد.",
      "دست‌ها در تمام مسیر در گارد می‌مانند.",
      "پا بعد از ضربه سریع به جای اول برمی‌گردد.",
      "روی میت، صدای ضربه تمیز و مسیر پا کوتاه است.",
    ],
  },
};
