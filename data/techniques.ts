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
  description?: string;
  isNew?: boolean;
  newLinks?: string[];
  links?: { label: string; href: string }[];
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
  updatedAt?: Date;
  items: TechniqueItem[];
}

export const TECHNIQUE_FAMILIES: TechniqueFamilyData[] = [
  {
    slug: "chagi",
    name: "چاگی",
    korean: "차기",
    group: "ضربات پا",
    description:
      "ضربه های پا در فرم های تگوک، با تعادل و بازگشت درست به ایستادن بعدی.",
    items: [
      { slug: "ap-chagi", name: "آپ چاگی", korean: "앞차기", latin: "Ap Chagi", belt: "سفید", level: "مبتدی", uses: ["پومسه", "کیوروگی", "آزمون کمربند"], hint: "ضربه مستقیم از جلو؛ زانو اول بالا می آید، ضربه با پنجه پا و برگشت کامل به جای اول." },
      { slug: "dollyeo-chagi", name: "دولیو چاگی", korean: "돌려차기", latin: "Dollyeo Chagi", belt: "آبی", level: "متوسط", uses: ["پومسه", "تگوک یوک جانگ", "کیوروگی"], hint: "ضربه چرخشی پا با روی پا؛ در فرم شش با نام الگول دولیو چاگی در حرکت های شش و دوازده اجرا می شود." },
      { slug: "yeop-chagi", name: "یوپ چاگی", korean: "옆차기", latin: "Yeop Chagi", belt: "سبز", level: "متوسط", uses: ["پومسه", "تگوک سا جانگ", "کیوروگی"], hint: "ضربه پا از پهلو با لبه بیرونی پا؛ در حرکت های هفت و هشت فرم چهار دو بار پیاپی اجرا می شود." },
      { slug: "ttwieo-ap-chagi", name: "تیو آپ چاگی", korean: "뛰어앞차기", latin: "Ttwieo Ap Chagi", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک پال جانگ"], hint: "آپ چاگی پرشی پس از آپ چاگی زمینی؛ در حرکت نوزده فرم هشت اجرا می شود." },
      { slug: "dubal-dangseong-ap-chagi", name: "دوبال دانگسانگ آپ چاگی", korean: "두발당성앞차기", latin: "Dubal Dangseong Ap Chagi", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک پال جانگ"], hint: "دو آپ چاگی پیاپی در یک پرش؛ در حرکت سه فرم هشت با کی هاپ اجرا می شود." },
      { slug: "pyojeok-chagi", name: "پیوجوک چاگی", korean: "표적차기", latin: "Pyojeok Chagi", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک چیل جانگ"], hint: "ضربه پا به کف دست هدف؛ در حرکت های بیست و یک و بیست و سه فرم هفت اجرا می شود." },
      { slug: "geodeup-yeop-chagi", name: "گودوپ یوپ چاگی", korean: "거듭옆차기", latin: "Geodeup Yeop Chagi", belt: "مشکی", level: "پیشرفته", uses: ["پومسه", "پومسه کوریو"], hint: "دو یوپ چاگی پیاپی با یک پا؛ اولی پایین و دومی بالاتر، بدون گذاشتن پا روی زمین." },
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
      { slug: "arae-maki", name: "آرائه ماکی", korean: "아래막기", latin: "Arae Makki", belt: "سفید", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع پایین تنه با ساعد از بالا به پایین؛ شانه رها و مچ سفت." },
      { slug: "eolgul-maki", name: "اولگول ماکی", korean: "얼굴막기", latin: "Eolgul Makki", belt: "سفید", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "دفاع صورت با ساعد از داخل به بیرون؛ زاویه آرنج ثابت می ماند." },
      { slug: "momtong-an-maki", name: "مومتونگ آن ماکی", korean: "몸통안막기", latin: "Momtong An Makki", belt: "سفید", level: "مبتدی", uses: ["پومسه", "تگوک ایل جانگ"], hint: "دفاع سطح میانی از بیرون به داخل بدن؛ در حرکت های هفت و نه فرم یک آمده است." },
      { slug: "han-sonnal-momtong-bakkat-maki", name: "هان سوننال مومتونگ پاکات ماکی", korean: "한손날몸통바깥막기", latin: "Han Sonnal Momtong Bakkat Makki", belt: "سبز", level: "متوسط", uses: ["پومسه", "تگوک سام جانگ"], hint: "دفاع لبه یک دست در سطح تنه رو به بیرون؛ در حرکت های هفت و نه فرم سه در دیت کوبی سوگی اجرا می شود." },
      { slug: "sonnal-momtong-maki", name: "سوننال مومتونگ ماکی", korean: "손날몸통막기", latin: "Sonnal Momtong Makki", belt: "سبز", level: "متوسط", uses: ["پومسه", "تگوک سا جانگ"], hint: "دفاع دو لبه دست در سطح تنه؛ در حرکت های یک و سه و هشت فرم چهار در دیت کوبی سوگی اجرا می شود." },
      { slug: "hansonnal-eolgul-biteureo-maki", name: "هان سون نال الگول پیتورو ماکی", korean: "한손날얼굴비틀어막기", latin: "Han Sonnal Eolgul Biteureo Makki", belt: "آبی", level: "متوسط", uses: ["پومسه", "تگوک یوک جانگ"], hint: "دفاع چرخشی لبه یک دست در سطح صورت؛ در حرکت های پنج و یازده فرم شش اجرا می شود." },
      { slug: "eolgul-bakkat-maki", name: "اولگول پاکات ماکی", korean: "얼굴바깥막기", latin: "Eolgul Bakkat Makki", belt: "آبی", level: "متوسط", uses: ["پومسه", "تگوک یوک جانگ"], hint: "دفاع سطح صورت رو به بیرون؛ در حرکت های شش و هشت فرم شش اجرا می شود." },
      { slug: "arae-hecheo-maki", name: "آره هچو ماکی", korean: "아래헤쳐막기", latin: "Arae Hecheo Makki", belt: "آبی", level: "متوسط", uses: ["پومسه", "تگوک یوک جانگ"], hint: "دفاع پایین دو دست با باز شدن آرام دست ها؛ در حرکت ده فرم شش اجرا می شود." },
      { slug: "batangson-momtong-maki", name: "باتانگ سون مومتونگ آن ماکی", korean: "바탕손몸통막기", latin: "Batangson Momtong Makki", belt: "آبی", level: "متوسط", uses: ["پومسه", "تگوک یوک جانگ"], hint: "دفاع کف دست در سطح تنه؛ در حرکت های هجده و نوزده فرم شش اجرا می شود." },
      { slug: "momtong-bakkat-maki", name: "مومتونگ پاکات ماکی", korean: "몸통바깥막기", latin: "Momtong Bakkat Makki", belt: "سبز", level: "مبتدی", uses: ["پومسه", "تگوک سا جانگ"], hint: "دفاع ساعد در سطح تنه رو به بیرون؛ در حرکت های نه و یازده فرم چهار در دیت کوبی سوگی اجرا می شود." },
      { slug: "geodeureo-arae-maki", name: "گودورو آره ماکی", korean: "거들어아래막기", latin: "Geodeureo Arae Makki", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک پال جانگ"], hint: "دفاع پایین با پشتیبانی مشت دیگر؛ در حرکت هجده فرم هشت اجرا می شود." },
      { slug: "sonnal-maki", name: "سون نال ماکی", korean: "손날막기", latin: "Sonnal Makki", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک پال جانگ"], hint: "دفاع دو لبه دست در سطح تنه؛ در فرم هشت اجرا می شود." },
      { slug: "oesanteul-maki", name: "و سانتول ماکی", korean: "외산틀막기", latin: "Oesanteul Makki", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک پال جانگ"], hint: "دفاع کوه یک طرفه همراه دفاع پایین دست دیگر؛ در فرم هشت اجرا می شود." },
      { slug: "geodeureo-bakkat-maki", name: "گودورو پاکات ماکی", korean: "거들어바깥막기", latin: "Geodeureo Bakkat Makki", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک پال جانگ"], hint: "دفاع میانی رو به بیرون با پشتیبانی مشت دیگر؛ حرکت یک فرم هشت است." },
      { slug: "hansonnal-momtong-yeop-maki", name: "هان سون نال مومتونگ یوپ ماکی", korean: "한손날몸통옆막기", latin: "Han Sonnal Momtong Yeop Makki", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک چیل جانگ"], hint: "دفاع لبه یک دست به پهلو در سطح تنه؛ در حرکت بیست و چهار فرم هفت اجرا می شود." },
      { slug: "arae-otgeoreo-maki", name: "اوتگورو آره ماکی", korean: "아래엇걸어막기", latin: "Arae Otgeoreo Makki", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک چیل جانگ"], hint: "دفاع پایین ضربدری با مچ های روی هم؛ در فرم هفت اجرا می شود." },
      { slug: "momtong-hecheo-maki", name: "پاکات پال موک مومتونگ هیچو ماکی", korean: "몸통헤쳐막기", latin: "Momtong Hecheo Makki", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک چیل جانگ"], hint: "دفاع میانی دو دست با باز شدن ساعدها رو به بیرون؛ در فرم هفت اجرا می شود." },
      { slug: "gawi-maki", name: "کاوی ماکی", korean: "가위막기", latin: "Gawi Makki", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک چیل جانگ"], hint: "دفاع قیچی با دو دست در سطح پایین و میانی؛ در حرکت های دوازده و سیزده فرم هفت اجرا می شود." },
      { slug: "geodeureo-batangson-maki", name: "گودورو باتانگ سون ماکی", korean: "거들어바탕손막기", latin: "Geodeureo Batangson Makki", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک چیل جانگ"], hint: "دفاع کف دست با پشتیبانی مشت زیر آرنج؛ در حرکت های هفت و نه فرم هفت اجرا می شود." },
      { slug: "sonnal-arae-maki", name: "سون نال آره ماکی", korean: "손날아래막기", latin: "Sonnal Arae Makki", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک چیل جانگ"], hint: "دفاع پایین دو لبه دست؛ در حرکت های پنج و شش فرم هفت اجرا می شود." },
      { slug: "sonnal-naeryeo-maki", name: "سون نال نریو ماکی", korean: "손날내려막기", latin: "Sonnal Naeryeo Makki", belt: "مشکی", level: "پیشرفته", uses: ["پومسه", "پومسه کوریو"], hint: "دفاع پایین با لبه دست؛ در بخش میانی پومسه کوریو پیش از آگی سون کال چیبی اجرا می شود." },
      { slug: "anpalmok-hecheo-maki", name: "آن پال موک مومتونگ هیچو ماکی", korean: "안팔목헤쳐막기", latin: "Anpalmok Hecheo Makki", belt: "مشکی", level: "پیشرفته", uses: ["پومسه", "پومسه کوریو"], hint: "دفاع میانی دو ساعد با باز شدن دست ها رو به بیرون؛ در حرکت های سیزده و پانزده کوریو." },
      { slug: "batangson-nulleo-maki", name: "باتانگ سون نولو ماکی", korean: "바탕손눌러막기", latin: "Batangson Nulleo Makki", belt: "مشکی", level: "پیشرفته", uses: ["پومسه", "پومسه کوریو"], hint: "دفاع فشاری با کف دست رو به پایین؛ پیش از پالکوپ یوپ چیگی در کوریو." },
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
      { slug: "ap-jumeok-jirugi", name: "مومتونگ جیروگی", korean: "몸통지르기", latin: "Momtong Jirugi", belt: "سفید", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "ضربه مشت مستقیم از کنار کمر؛ شانه بالا نمی آید و بازو کاملا باز نمی شود." },
      { slug: "eolgul-jirugi", name: "اولگول جیروگی", korean: "얼굴지르기", latin: "Eolgul Jirugi", belt: "زرد", level: "مبتدی", uses: ["پومسه", "تگوک ایی جانگ", "آزمون کمربند"], hint: "مشت مستقیم در سطح صورت؛ در حرکت های هشت و ده فرم دو با آپ چاگی و آپ کوبی سوگی آمده است." },
      { slug: "momtong-dubon-jirugi", name: "مومتونگ دوبون جیروگی", korean: "몸통두번지르기", latin: "Momtong Dubeon Jirugi", belt: "سبز", level: "مبتدی", uses: ["پومسه", "تگوک سام جانگ"], hint: "دو مشت پیاپی در سطح تنه؛ در فرم سه پس از آپ چاگی و فرود در آپ کوبی سوگی اجرا می شود." },
      { slug: "han-sonnal-mok-chigi", name: "هان سوننال موک چیگی", korean: "한손날목치기", latin: "Han Sonnal Mok Chigi", belt: "سبز", level: "متوسط", uses: ["پومسه", "تگوک سام جانگ"], hint: "ضربه لبه یک دست به گردن؛ در حرکت های پنج و شش فرم سه در آپ سوگی اجرا می شود." },
      { slug: "pyeonsonkkeut-sewo-jirugi", name: "پیون سون کئوت سوو جیروگی", korean: "편손끝세워지르기", latin: "Pyeonsonkkeut Sewo Jirugi", belt: "سبز", level: "متوسط", uses: ["پومسه", "تگوک سا جانگ"], hint: "ضربه نوک انگشت های کشیده به صورت عمودی؛ در حرکت های دو و چهار فرم چهار اجرا می شود." },
      { slug: "jebipoom-mok-chigi", name: "جه بی پوم موک چیگی", korean: "제비품목치기", latin: "Jebipoom Mok Chigi", belt: "سبز", level: "متوسط", uses: ["پومسه", "تگوک سا جانگ"], hint: "ضربه لبه دست به گردن همراه دفاع بالای لبه دست دیگر؛ در حرکت های پنج و سیزده فرم چهار اجرا می شود." },
      { slug: "mejumeok-naeryeo-chigi", name: "مه جوموک نریو چیگی", korean: "메주먹내려치기", latin: "Mejumeok Naeryeo Chigi", belt: "آبی", level: "متوسط", uses: ["پومسه", "تگوک او جانگ"], hint: "ضربه پایین رونده با زیر مشت؛ در حرکت های دو و چهار فرم پنج اجرا می شود." },
      { slug: "mejumeok-yeop-jirugi", name: "مه جوموک یوپ جیروگی", korean: "메주먹옆지르기", latin: "Mejumeok Yeop Jirugi", belt: "آبی", level: "متوسط", uses: ["پومسه", "تگوک او جانگ"], hint: "ضربه زیر مشت به پهلو همزمان با یوپ چاگی؛ در حرکت های شانزده و هجده فرم پنج اجرا می شود." },
      { slug: "palgup-dollyeo-chigi", name: "پالکوپ دولیو چاگی", korean: "팔굽돌려치기", latin: "Palgup Dollyeo Chigi", belt: "آبی", level: "متوسط", uses: ["پومسه", "تگوک او جانگ"], hint: "ضربه چرخشی آرنج با کمک کف دست دیگر؛ در حرکت های ده و دوازده فرم پنج اجرا می شود." },
      { slug: "palgup-pyojeok-chigi", name: "پالکوپ پیوجوک چیگی", korean: "팔굽표적치기", latin: "Palgup Pyojeok Chigi", belt: "آبی", level: "متوسط", uses: ["پومسه", "تگوک او جانگ"], hint: "ضربه آرنج به کف دست باز؛ در حرکت های شانزده و هجده فرم پنج پس از یوپ چاگی اجرا می شود." },
      { slug: "deungjumeok-ap-chigi", name: "دونگ جوموک آپ چیگی", korean: "등주먹앞치기", latin: "Deungjumeok Ap Chigi", belt: "سبز", level: "متوسط", uses: ["پومسه", "تگوک سا جانگ"], hint: "ضربه پشت مشت رو به جلو در سطح صورت؛ در حرکت چهارده فرم چهار پس از آپ چاگی اجرا می شود." },
      { slug: "danggyeo-teok-jirugi", name: "جوموک دانگیو توک جیروگی", korean: "당겨턱지르기", latin: "Danggyeo Teok Jirugi", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک پال جانگ"], hint: "مشت رو به بالا به چانه همراه کشیدن دست دیگر؛ در فرم هشت آهسته اجرا می شود." },
      { slug: "momtong-yeop-jirugi", name: "مومتونگ یوپ جیروگی", korean: "몸통옆지르기", latin: "Momtong Yeop Jirugi", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک چیل جانگ"], hint: "مشت میانی به پهلو در جوجوم سوگی؛ حرکت پایانی فرم هفت با کی هاپ است." },
      { slug: "deungjumeok-bakkat-chigi", name: "دونگ جوموک پاکات چیگی", korean: "등주먹바깥치기", latin: "Deungjumeok Bakkat Chigi", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک چیل جانگ"], hint: "ضربه پشت مشت رو به بیرون؛ در حرکت های بیست و بیست و دو فرم هفت اجرا می شود." },
      { slug: "dujumeok-jeochyeo-jirugi", name: "دو جوموک مومتونگ جچو جیروگی", korean: "두주먹젖혀지르기", latin: "Dujumeok Jeochyeo Jirugi", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک چیل جانگ"], hint: "دو مشت رو به بالا همزمان پس از پرش کوتاه؛ در فرم هفت اجرا می شود." },
      { slug: "mureup-chigi", name: "موروپ چیگی", korean: "무릎치기", latin: "Mureup Chigi", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک چیل جانگ"], hint: "ضربه زانو همراه کشیدن دست ها رو به پایین؛ در فرم هفت اجرا می شود." },
      { slug: "bojumeok", name: "بوجوموک", korean: "보주먹", latin: "Bojumeok", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک چیل جانگ"], hint: "مشت پوشیده با دست روی مشت دیگر و حرکت آهسته رو به بالا؛ در حرکت یازده فرم هفت اجرا می شود." },
      { slug: "sonnal-bakkat-chigi", name: "هان سون نال پاکات اوپو چیگی", korean: "손날바깥치기", latin: "Sonnal Bakkat Chigi", belt: "مشکی", level: "پیشرفته", uses: ["پومسه", "پومسه کوریو"], hint: "ضربه لبه دست رو به بیرون در سطح گردن؛ پس از گودوپ یوپ چاگی در کوریو." },
      { slug: "kaljaebi", name: "آگی سون کال چیبی", korean: "칼재비", latin: "Kaljaebi", belt: "مشکی", level: "پیشرفته", uses: ["پومسه", "پومسه کوریو"], hint: "ضربه دست باز در سطح گلو؛ در بخش میانی و پایان پومسه کوریو اجرا می شود." },
      { slug: "mureup-nulleo-kkeokgi", name: "موروپ کوکی", korean: "무릎눌러꺾기", latin: "Mureup Nulleo Kkeokgi", belt: "مشکی", level: "پیشرفته", uses: ["پومسه", "پومسه کوریو"], hint: "فشار دست روی زانو و نگه داشتن پا با دست دیگر؛ در حرکت های دوازده و چهارده کوریو." },
      { slug: "pyojeok-jirugi", name: "پیوجوک جیروگی", korean: "표적지르기", latin: "Pyojeok Jirugi", belt: "مشکی", level: "پیشرفته", uses: ["پومسه", "پومسه کوریو"], hint: "مشت به کف دست هدف در جوجوم سوگی؛ در حرکت های هفده و بیست و دو کوریو." },
      { slug: "pyeonsonkkeut-jeocheo-jirugi", name: "پیون سون کوت آره چچو جیروگی", korean: "편손끝젖혀지르기", latin: "Pyeonsonkkeut Jeocheo Jirugi", belt: "مشکی", level: "پیشرفته", uses: ["پومسه", "پومسه کوریو"], hint: "ضربه نوک انگشت ها در سطح پایین با کف دست رو به بالا؛ در حرکت های هجده و بیست و سه کوریو." },
      { slug: "palgup-yeop-chigi", name: "پالکوپ یوپ چیگی", korean: "팔굽옆치기", latin: "Palgup Yeop Chigi", belt: "مشکی", level: "پیشرفته", uses: ["پومسه", "پومسه کوریو"], hint: "ضربه آرنج به پهلو با پشتیبانی دست دیگر؛ در حرکت های بیست و بیست و پنج کوریو." },
      { slug: "mejumeok-naeryeo-pyojeok-chigi", name: "مه جوموک آره پیوجوک چیگی", korean: "메주먹내려표적치기", latin: "Mejumeok Naeryeo Pyojeok Chigi", belt: "مشکی", level: "پیشرفته", uses: ["پومسه", "پومسه کوریو"], hint: "ضربه آرام و پایین رونده زیر مشت به کف دست هدف؛ حرکت بیست و شش کوریو." },
    ],
  },
  {
    slug: "poomsae",
    name: "پومسه",
    korean: "품새",
    group: "فرم ها",
    description:
      "فرم های تگوک و پومسه کوریو با مسیر اجرا و حرکت های هر فرم؛ فرم یک تا هشت و کوریو کامل ثبت شده اند.",
    items: [
      { slug: "taegeuk-il-jang", name: "تگوک ایل جانگ", korean: "태극 1장", latin: "Taegeuk Il Jang", belt: "سفید", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "فرم یک کمربند سفید؛ نشانه آن KEON یعنی آسمان و نور است و ۱۸ حرکت دارد." },
      { slug: "taegeuk-ee-jang", name: "تگوک ایی جانگ", korean: "태극 2장", latin: "Taegeuk Ee Jang", belt: "زرد", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "فرم دو کمربند زرد؛ نشانه آن TAE یعنی شادی و نشاط است و ۱۸ حرکت دارد." },
      { slug: "taegeuk-sam-jang", name: "تگوک سام جانگ", korean: "태극 3장", latin: "Taegeuk Sam Jang", belt: "سبز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "فرم سه کمربند سبز؛ نشانه آن RI یعنی آتش و خورشید است و ۲۰ حرکت دارد." },
      { slug: "taegeuk-sa-jang", name: "تگوک سا جانگ", korean: "태극 4장", latin: "Taegeuk Sa Jang", belt: "سبز", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "فرم چهار کمربند سبز؛ نشانه آن JIN یعنی رعد است و ۲۰ حرکت دارد." },
      { slug: "taegeuk-oh-jang", name: "تگوک او جانگ", korean: "태극 5장", latin: "Taegeuk Oh Jang", belt: "آبی", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "فرم پنج کمربند آبی؛ نشانه آن SEON یعنی باد است و ۲۰ حرکت دارد." },
      { slug: "taegeuk-yuk-jang", name: "تگوک یوک جانگ", korean: "태극 6장", latin: "Taegeuk Yuk Jang", belt: "آبی", level: "متوسط", uses: ["پومسه", "آزمون کمربند"], hint: "فرم شش کمربند آبی؛ نشانه آن GAM یعنی آب است و ۱۹ حرکت دارد." },
      { slug: "taegeuk-chil-jang", name: "تگوک چیل جانگ", korean: "태극 7장", latin: "Taegeuk Chil Jang", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم هفت کمربند قرمز؛ نشانه آن GAN یعنی کوه است و ۲۵ حرکت دارد." },
      { slug: "taegeuk-pal-jang", name: "تگوک پال جانگ", korean: "태극 8장", latin: "Taegeuk Pal Jang", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "آزمون کمربند"], hint: "فرم هشت کمربند قرمز؛ نشانه آن GON یعنی زمین است و ۲۷ حرکت دارد." },
      { slug: "koryo", name: "پومسه کوریو", korean: "고려", latin: "Koryo", belt: "مشکی", level: "پیشرفته", uses: ["پومسه", "آزمون پوم دو و دان دو"], hint: "پومسه کوریو فرم آزمون پوم دو و دان دو است و ۳۰ حرکت دارد." },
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
      { slug: "ap-seogi", name: "آپ سوگی", korean: "앞서기", latin: "Ap Seogi", belt: "سفید", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "قدم کوتاه رو به جلو با وزن متعادل روی هر دو پا." },
      { slug: "ap-kubi-seogi", name: "آپ کوبی سوگی", korean: "앞굽이서기", latin: "Ap Kubi Seogi", belt: "سفید", level: "مبتدی", uses: ["پومسه", "آزمون کمربند"], hint: "قدم بلند، زانوی جلو خم و پای عقب کشیده؛ پایه ضربه های قدرتی." },
      { slug: "wen-seogi", name: "ون سوگی", korean: "왼서기", latin: "Wen Seogi", belt: "آبی", level: "متوسط", uses: ["پومسه", "تگوک او جانگ"], hint: "ایستادن چپ کوتاه و راست؛ در حرکت دو فرم پنج اجرا می شود." },
      { slug: "oreun-seogi", name: "اورن سوگی", korean: "오른서기", latin: "Oreun Seogi", belt: "آبی", level: "متوسط", uses: ["پومسه", "تگوک او جانگ"], hint: "ایستادن راست کوتاه و راست؛ در حرکت چهار فرم پنج اجرا می شود." },
      { slug: "dwikkoa-seogi", name: "دیت کوآ سوگی", korean: "뒤꼬아서기", latin: "Dwikkoa Seogi", belt: "آبی", level: "متوسط", uses: ["پومسه", "تگوک او جانگ"], hint: "ایستادن ضربدری عقب؛ در حرکت بیست فرم پنج با کی هاپ اجرا می شود." },
      { slug: "naranhi-seogi", name: "ناران هی سوگی", korean: "나란히서기", latin: "Naranhi Seogi", belt: "آبی", level: "مبتدی", uses: ["پومسه", "تگوک یوک جانگ"], hint: "ایستادن موازی با پاهای هم عرض شانه؛ در حرکت ده فرم شش اجرا می شود." },
      { slug: "dwit-kubi-seogi", name: "دیت کوبی سوگی", korean: "뒷굽이서기", latin: "Dwit Kubi Seogi", belt: "سبز", level: "مبتدی", uses: ["پومسه", "تگوک سام جانگ", "تگوک سا جانگ"], hint: "ایستادن عقب با وزن بیشتر روی پای عقب؛ نخستین بار در حرکت های هفت و نه فرم سه دیده می شود." },
      { slug: "ap-kkoa-seogi", name: "آپ کوآ سوگی", korean: "앞꼬아서기", latin: "Ap Kkoa Seogi", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک پال جانگ"], hint: "ایستادن ضربدری جلو؛ در گذر فرم هشت به سمت مخالف اجرا می شود." },
      { slug: "juchum-seogi", name: "جوجوم سوگی", korean: "주춤서기", latin: "Juchum Seogi", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک چیل جانگ"], hint: "ایستادن اسب سواری با پاهای باز و زانوهای خم؛ در پایان فرم هفت اجرا می شود." },
      { slug: "moa-seogi", name: "موا سوگی", korean: "모아서기", latin: "Moa Seogi", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک چیل جانگ"], hint: "ایستادن بسته با پاهای کنار هم؛ در حرکت یازده فرم هفت اجرا می شود." },
      { slug: "beom-seogi", name: "بوم سوگی", korean: "범서기", latin: "Beom Seogi", belt: "قرمز", level: "پیشرفته", uses: ["پومسه", "تگوک چیل جانگ"], hint: "ایستادن ببر با وزن بیشتر روی پای عقب و پاشنه پای جلو بلند؛ در فرم هفت اجرا می شود." },
      { slug: "tongmilgi-junbi", name: "تونگ میلگی جونبی سوگی", korean: "통밀기준비", latin: "Tongmilgi Junbi", belt: "مشکی", level: "پیشرفته", uses: ["پومسه", "پومسه کوریو"], hint: "آماده باش آغاز و پایان کوریو با فشار آرام هر دو دست رو به جلو." },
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
