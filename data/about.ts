export const ABOUT_INTRO = {
  eyebrow: "درباره تک یار",
  title: "مرجع فارسی تکواندو، کنار تمرین تو",
  description:
    "تک یار فن ها، فرم ها، پومسه و کمربندهای تکواندو را در یک مرجع فارسی کنار هم آورده است تا هنرجو و مربی، هر فن را با نام کره ای، گام های اجرا و اشتباه های رایجش پیدا کنند.",
};

export type AboutStatId = "techniques" | "families" | "poomsae" | "belts";

export interface AboutStatMeta {
  id: AboutStatId;
  label: string;
  hint: string;
}

export const ABOUT_STATS_META: AboutStatMeta[] = [
  { id: "techniques", label: "فن و فرم در مرجع", hint: "هر کدام با صفحه جدا و توضیح اجرا" },
  { id: "families", label: "خانواده فن", hint: "از ضربات پا و دست تا دفاع و ایستادن" },
  { id: "poomsae", label: "فرم و پومسه", hint: "از فرم های تگوک تا پومسه های دان" },
  { id: "belts", label: "سطح کمربند", hint: "سطح هر فن در صفحه خودش مشخص است" },
];

export const ABOUT_STORY = {
  eyebrow: "قصه تک یار",
  title: "چرا این مرجع ساخته شد",
  paragraphs: [
    "بیشتر آموزش های فارسی تکواندو پراکنده اند؛ یک فن در یک ویدیو، نام کره ای اش در جایی دیگر و شرایط آزمون کمربند در سایتی دیگر. هنرجو برای مرور یک فن ساده باید چند جا را بگردد و آخر هم مطمئن نیست کدام توضیح درست است.",
    "تک یار این پراکندگی را کم می کند. فن ها بر اساس خانواده دسته بندی شده اند، هر فن صفحه خودش را دارد و در کنار مرجع، مجله تک یار مقاله های تمرینی منتشر می کند. اپ تک یار هم برای مدیریت باشگاه و شاگردها در کنار همین مرجع قرار می گیرد.",
  ],
};

export const ABOUT_MOTTO_CARD = {
  quotes: [
    {
      quote: "در تکواندو، هر کمربند با هزار تمرین ساده شروع می شود؛ تک یار همان تمرین ها را منظم و قابل مرور می کند.",
      author: "تک یار",
    },
    {
      quote: "فن را وقتی یاد گرفته ای که گام هایش را بدون فکر کردن اجرا کنی؛ مرور درست، راه رسیدن به آن نقطه است.",
      author: "تک یار",
    },
    {
      quote: "هدف این نیست که ساعت بیشتری روی تشک باشی؛ هدف این است که هر ساعت تمرین، درست تر صرف شود.",
      author: "تک یار",
    },
  ],
  navLabels: { prev: "نقل قول قبلی", next: "نقل قول بعدی" },
};

export type AboutIconName = "target" | "trending-up" | "messages-square" | "sparkles";

export interface AboutValue {
  id: string;
  title: string;
  description: string;
  iconName: AboutIconName;
}

export const ABOUT_VALUES: AboutValue[] = [
  {
    id: "precision",
    title: "توضیح دقیق هر فن",
    description: "گام های اجرا، اشتباه های رایج و نکته های مربی در صفحه هر فن کنار هم آمده است.",
    iconName: "target",
  },
  {
    id: "path",
    title: "مسیر روشن کمربند",
    description: "سطح کمربند هر فن مشخص است تا بدانی برای قدم بعدی چه چیزی را باید تمرین کنی.",
    iconName: "trending-up",
  },
  {
    id: "magazine",
    title: "مجله تمرینی",
    description: "در مجله تک یار مقاله هایی درباره تمرین، آزمون و آماده سازی مسابقه منتشر می شود.",
    iconName: "messages-square",
  },
  {
    id: "simplicity",
    title: "سادگی و تمرکز",
    description: "بدون شلوغی اضافه؛ مرجع فن ها و مقاله ها، همان چیزی که در تمرین روزانه به کار می آید.",
    iconName: "sparkles",
  },
];

export const ABOUT_CTA = {
  title: "پیشنهادی برای بهتر شدن تک یار داری؟",
  description: "اگر فن یا موضوعی را در مرجع پیدا نکردی یا اشکالی دیدی، از صفحه تماس برای ما بنویس.",
  actionLabel: "تماس با تک یار",
  actionHref: "/contact",
};
