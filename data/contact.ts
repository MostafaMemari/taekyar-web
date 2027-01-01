export const CONTACT_PAGE_INTRO = {
  eyebrow: "تماس با ما",
  title: "حرفی برای گفتن یا سوالی درباره تک یار داری؟",
  description:
    "از فرم زیر یا راه های ارتباطی این صفحه پیام بفرست؛ گزارش اشکال، پیشنهاد فن جدید یا پیشنهاد همکاری. موضوع را روشن بنویس تا پیامت به بخش درست برسد.",
};

export const SUPPORT_EMAIL = "info@taekyar.ir";
export const SUPPORT_PHONE_NUMBER = "+982191008524";

export type ContactIconName = "mail" | "phone" | "send" | "instagram";

export interface ContactChannel {
  id: string;
  title: string;
  value: string;
  hint: string;
  href: string;
  isExternal: boolean;
  iconName: ContactIconName;
}

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: "email",
    title: "ایمیل",
    value: SUPPORT_EMAIL,
    hint: "برای پیام های رسمی و همکاری",
    href: `mailto:${SUPPORT_EMAIL}`,
    isExternal: false,
    iconName: "mail",
  },
  {
    id: "phone",
    title: "تلفن",
    value: "021 - 9100 8524",
    hint: "برای گفت وگوی مستقیم",
    href: `tel:${SUPPORT_PHONE_NUMBER}`,
    isExternal: false,
    iconName: "phone",
  },
  {
    id: "telegram",
    title: "تلگرام",
    value: "@TaekyarApp",
    hint: "پیام در تلگرام",
    href: "https://t.me/TaekyarApp",
    isExternal: true,
    iconName: "send",
  },
  {
    id: "instagram",
    title: "اینستاگرام",
    value: "@taekyar.app",
    hint: "صفحه اینستاگرام تک یار",
    href: "https://instagram.com/taekyar.app",
    isExternal: true,
    iconName: "instagram",
  },
];

export type TipIconName = "pen-line" | "book-open";

export interface PreContactTip {
  title: string;
  description: string;
  iconName: TipIconName;
}

export const PRE_CONTACT_TIPS: PreContactTip[] = [
  {
    title: "موضوع را روشن بنویس",
    description: "در موضوع پیام مشخص کن درباره فن، مجله، اپ یا همکاری حرف می زنی.",
    iconName: "pen-line",
  },
  {
    title: "جزئیات لازم را بیاور",
    description: "اگر اشکالی دیدی، نام فن یا نشانی صفحه را هم بنویس تا راحت تر بررسی شود.",
    iconName: "book-open",
  },
];

export const QUICK_FAQ_LABEL = "پاسخ بسیاری از سوال ها را می توانی در پرسش های متداول پیدا کنی.";

export const FOLLOW_TITLE = "تک یار را دنبال کنید";

export const SUBJECT_OPTIONS = [
  "گزارش اشکال در سایت یا اپ",
  "پیشنهاد فن یا موضوع جدید",
  "همکاری",
  "سوال درباره تمرین و کمربندها",
  "موضوع دیگر",
] as const;

export interface ContactMessageDraft {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const FORM_LABELS = {
  legend: "فرم تماس",
  name: "نام و نام خانوادگی",
  namePlaceholder: "مثلا سارا محمدی",
  email: "آدرس ایمیل",
  emailPlaceholder: "you@example.com",
  subject: "موضوع پیام",
  message: "پیام شما",
  messagePlaceholder: "هرچه دوست داری برایمان بنویسی…",
  submit: "ارسال پیام",
  formHint: "با ارسال فرم، پیامت به صورت ایمیل برای ما باز می شود و ارسال نهایی در اپ ایمیل خودت انجام می شود.",
  successTitle: "پیامت آماده ارسال است",
  successDescription:
    "اگر اپ ایمیل باز شد، دکمه ارسال را بزن. متن پیامت همین جا مانده است؛ اگر باز نشد، آن را کپی کن و مستقیم به آدرس ایمیل بالای صفحه بفرست.",
  resetAction: "نوشتن پیام دیگر",
} as const;

export const FORM_ERRORS = {
  name: "نامت را بنویس تا بدانیم با چه کسی حرف می زنیم.",
  emailRequired: "برای دریافت پاسخ، ایمیلت را وارد کن.",
  emailInvalid: "این یک نشانی ایمیل معتبر نیست؛ بررسی کن.",
  messageShort: "پیام خیلی کوتاه است؛ کمی بیشتر توضیح بده (حداقل ۱۰ حرف).",
} as const;
