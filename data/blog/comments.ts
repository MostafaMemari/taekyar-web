export interface PostComment {
  id: string;
  author: string;
  role: string;
  isTeamAuthor?: boolean;
  date: string;
  message: string;
  replies?: PostComment[];
}

export const COMMENTS_LABELS = {
  eyebrow: "گفتگو با خواننده‌های مجله",
  title: "دیدگاه‌ها",
  countSuffix: "دیدگاه",
  formTitle: "دیدگاهت را بنویس",
  addCommentButton: "ثبت دیدگاه",
} as const;

export const COMMENT_REPLY_LABELS = {
  replyButton: "پاسخ به دیدگاه",
  threadLabel: "پاسخ‌های این دیدگاه",
  replyToPrefix: "در پاسخ به",
  submit: "ارسال پاسخ",
  submitting: "در حال ارسال…",
  cancel: "انصراف",
  messageLabel: "متن پاسخ",
  messagePlaceholder: "پاسخت را بنویس…",
} as const;

export const COMMENT_FORM_LABELS = {
  name: "نام و نام خانوادگی",
  namePlaceholder: "مثلاً سارا محمدی",
  message: "دیدگاه شما",
  messagePlaceholder: "نظرت درباره این مقاله چیه؟",
  submit: "ثبت دیدگاه",
  submitting: "در حال ارسال…",
  formHint: "پیش از انتشار، دیدگاهت توسط تیم تحریریه بررسی می‌شود.",
  captchaLabel: "تأیید امنیتی",
  captchaHint: "اعداد داخل تصویر را وارد کنید",
  captchaClickHint: "برای کد جدید روی تصویر کلیک کنید",
  captchaPlaceholder: "مثلاً ۷۳۹۴",
  captchaUnavailable: "کد امنیتی موقتاً در دسترس نیست؛ روی تصویر کلیک کنید.",
} as const;

export const COMMENT_TOAST_MESSAGES = {
  successTitle: "پیامت ثبت شد!",
  successDescription:
    "ممنون از دیدگاهت؛ پس از بررسی، در همین بخش منتشر می‌شود.",
  errorTitle: "ثبت انجام نشد",
  errorDescription:
    "یک خطای غیرمنتظره رخ داد؛ چند لحظه بعد دوباره تلاش کن.",
  rateLimitedTitle: "کمی صبر کن",
  rateLimitedDescription:
    "در مدت کوتاه چند دیدگاه ثبت کرده‌ای؛ چند دقیقه بعد دوباره تلاش کن.",
  captchaWrongTitle: "کد امنیتی اشتباه است",
  captchaWrongDescription: "کد امنیتی اشتباه است؛ دوباره امتحان کنید.",
  captchaExpiredTitle: "کد امنیتی منقضی شد",
  captchaExpiredDescription:
    "کد امنیتی منقضی شده است؛ روی تصویر کلیک کنید تا کد جدید بگیرید.",
  captchaMissingTitle: "کد امنیتی را وارد کنید",
  captchaMissingDescription: "اعداد داخل تصویر را در کادر مربوطه بنویسید.",
} as const;

export const COMMENT_FORM_ERRORS = {
  name: "نامت را بنویس تا در گفتگو شناخته شوی.",
  messageShort: "متن خیلی کوتاه است؛ کمی بیشتر بنویس (حداقل ۱۰ حرف).",
  messageLong: "متن دیدگاه بیش از حد طولانی است.",
  captchaRequired: "کد امنیتی را وارد کنید.",
} as const;
