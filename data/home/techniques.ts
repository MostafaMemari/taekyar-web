import {
  Footprints,
  Hand,
  ScrollText,
  Shield,
  type LucideIcon,
} from "lucide-react";

export interface TechniqueFamily {
  Icon: LucideIcon;
  name: string;
  korean: string;
  group: string;
  count: string;
  description: string;
  examples: string[];
}

export const TECHNIQUES_ENCYCLOPEDIA = {
  title: "دانشنامه فن های تک یار",
  description:
    "فن های رسمی تکواندو، دسته بندی شده و بازبینی شده توسط تیم تحریریه تک یار؛ برای هر فن اجرای گام به گام و نکته های آزمون کمربند آمده است.",
  stats: [
    { value: "۴", label: "خانواده فن" },
    { value: "۴۷", label: "فن و فرم استاندارد" },
    { value: "۶", label: "آزمون کمربند" },
  ],
  families: [
    {
      Icon: Footprints,
      name: "چاگی",
      korean: "차기",
      group: "ضربات پا",
      count: "۱۲ فن",
      description:
        "هویت اصلی تکواندو؛ از آپ چاگی ساده تا ناریو چاگی دوضربه، با تکیه بر تعادل و بازگشت کامل پا.",
      examples: ["آپ چاگی", "دولیو چاگی", "یوپ چاگی", "هوریو چاگی"],
    },
    {
      Icon: Shield,
      name: "ماکی",
      korean: "막기",
      group: "دفاع ها",
      count: "۱۰ فن",
      description:
        "دفاع با ساعد، لبه دست و تن؛ زاویه درست و سفت کردن مچ، تفاوت دفاع آموزشی و دفاع واقعی است.",
      examples: ["آرائه ماکی", "هانسونال ماکی", "کاوی ماکی", "یوپ ماکی"],
    },
    {
      Icon: Hand,
      name: "جیروگی",
      korean: "지르기",
      group: "ضربات دست",
      count: "۸ فن",
      description:
        "ضربه مشت و لبه دست از جای درست شروع می شود: کمر، نه شانه؛ پایه فرم و دفاع شخصی.",
      examples: ["آپ جموکی", "دوبان جموکی", "سونال جموکی", "پیسون جموکی"],
    },
    {
      Icon: ScrollText,
      name: "فرم ها و پومسه",
      korean: "품새",
      group: "تگوک و دان",
      count: "۹ فرم و پومسه",
      description:
        "هشت فرم تگوک و پومسه های دان از کوریو؛ ردیف درست فن ها با نفس و ریتم، آیینه پیشرفت هر کمربند.",
      examples: ["تگوک ایل جانگ", "تگوک سام جانگ", "پومسه کوریو"],
    },
  ] satisfies TechniqueFamily[],
  captionLead: "می خواهی همه را یک جا ببینی؟",
  captionLinkLabel: "در بخش تکنیک های بلاگ",
  captionRest: "آموزش هر فن با ویدیو و نکته های مربی ها منتشر می شود.",
};

export interface Technique {
  name: string;
  korean: string;
  group: string;
  hint: string;
}

export const TECHNIQUE_POOL: Technique[] = [
  {
    name: "آپ چاگی",
    korean: "앞차기",
    group: "چاگی",
    hint: "زانو اول بالا می آید، بعد ضربه با پنجه پا و برگشت دقیق به جای اول.",
  },
  {
    name: "دولیو چاگی",
    korean: "돌려차기",
    group: "چاگی",
    hint: "کف پای تکیه گاه می چرخد، ضربه با روی پا و گارد دست ها تا آخر.",
  },
  {
    name: "یوپ چاگی",
    korean: "옆차기",
    group: "چاگی",
    hint: "ضربه با لبه بیرونی پا به پهلو؛ بالاتنه مایل نشود.",
  },
  {
    name: "هوریو چاگی",
    korean: "후려차기",
    group: "چاگی",
    hint: "اول نگاه می چرخد، بعد بدن؛ ضربه با پاشنه در مسیر قوسی.",
  },
  {
    name: "باندال چاگی",
    korean: "반달차기",
    group: "چاگی",
    hint: "مسیر هلالی از بیرون به داخل؛ گزینه ی نزدیک بازی.",
  },
  {
    name: "ناریو چاگی",
    korean: "나이차기",
    group: "چاگی",
    hint: "دو ضربه پشت سرهم از پایین به بالا؛ ران کشیده، تعادل کامل.",
  },
  {
    name: "آرائه ماکی",
    korean: "아래막기",
    group: "ماکی",
    hint: "ساعد از بالا به پایین؛ شانه رها و مچ سفت.",
  },
  {
    name: "هانسونال ماکی",
    korean: "한손날막기",
    group: "ماکی",
    hint: "دفاع با لبه دست؛ دست دیگر همزمان به کمر جمع می شود.",
  },
  {
    name: "آپ جموکی",
    korean: "앞주먹지르기",
    group: "جیروگی",
    hint: "مشت از کنار کمر مستقیم به جلو؛ شانه بالا نمی آید.",
  },
  {
    name: "تگوک ایل",
    korean: "태극 1장",
    group: "فرم",
    hint: "اولین فرم؛ ترکیب آرائه ماکی و آپ چاگی با نفس آرام.",
  },
];

export const TECHNIQUE_SHUFFLE = {
  title: "سری به دانشنامه فن ها بزن",
  description:
    "هر بار که این صفحه را باز کنی، چند فن تازه از دانشنامه اینجا می نشیند؛ اسم کره ای، نکته ی اجرا و خانواده اش کنار هم.",
  actionLabel: "دیدن همه فن ها",
};
