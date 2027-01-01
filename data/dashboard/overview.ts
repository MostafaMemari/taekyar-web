import { Clock3, FileText, Images, Swords } from "lucide-react";

export const OVERVIEW_LABELS = {
  title: "نمای کلی",
  description: "مرجع فن ها، مجله و رسانه تک یار در یک نگاه؛ همه از دیتابیس و باکت رسانه.",
  postsCount: "مقاله منتشرشده",
  techniquesCount: "فن منتشرشده در مرجع",
  mediaCount: "فایل رسانه",
  newTechnique: "فن جدید",
  recentTechniquesTitle: "آخرین فن ها",
  recentTechniquesHint: "تازه ترین فن های ثبت شده در مرجع",
  emptyTechniques: "هنوز فنی ثبت نشده",
  emptyTechniquesHint: "اولین فن را بسازید تا در مرجع نمایش داده شود.",
  viewAllTechniques: "همه فن ها",
  systemTitle: "وضعیت سامانه",
  systemHint: "اتصال دیتابیس و رسانه Cloudflare R2",
  databaseOk: "دیتابیس متصل است",
  databaseError: "اتصال دیتابیس برقرار نشد",
  mediaOk: "رسانه R2 در دسترس است",
  mediaError: "رسانه R2 در دسترس نیست",
  dbErrorTitle: "داشبورد به دیتابیس وصل نشد",
  dbErrorHint: "اتصال دیتابیس را بررسی کنید و دوباره صفحه را باز کنید؛ خطای واقعی در لاگ سرور ثبت شد.",
  approvedComments: "دیدگاه تأییدشده",
  pendingComments: "دیدگاه در انتظار بررسی",
  rejectedComments: "دیدگاه ردشده",
  pendingTitle: "دیدگاه های در انتظار بررسی",
  emptyPending: "دیدگاه جدیدی در صف بررسی نیست.",
  manageComments: "مدیریت دیدگاه ها",
  newPost: "مقاله جدید",
  recentPostsTitle: "آخرین مقاله ها",
  onPostSuffix: "روی مقاله:",
  pendingHint: "دیدگاه هایی که پیش از انتشار نیاز به تأیید دارند",
  emptyPendingHint: "همه دیدگاه ها بررسی شده اند — مورد جدیدی در صف نیست.",
  recentPostsHint: "آخرین مقاله های منتشرشده و پیش نویس — برای ویرایش سریع انتخاب کنید",
  emptyPosts: "هنوز مقاله ای نیست",
  emptyPostsHint: "اولین مقاله را بسازید تا اینجا نمایش داده شود.",
  viewAllPosts: "همه مقاله ها",
  activityTitle: "فعالیت دیدگاه ها",
  activityHint: "دیدگاه های ثبت شده در ۱۲ هفته اخیر",
  activityChartLabel: "نمودار ستونی دیدگاه های ۱۲ هفته اخیر",
  activityOldest: "۱۲ هفته پیش",
  activityNewest: "امروز",
  activityTotalSuffix: "دیدگاه",
} as const;

export type OverviewStatTone = "brand" | "warning" | "success" | "neutral";

export interface OverviewStatCard {
  key: "techniques" | "posts" | "media" | "pending";
  label: string;
  icon: typeof FileText;
  tone: OverviewStatTone;
  href: string;
}

export const OVERVIEW_STAT_CARDS: OverviewStatCard[] = [
  {
    key: "techniques",
    label: OVERVIEW_LABELS.techniquesCount,
    icon: Swords,
    tone: "brand",
    href: "/dashboard/techniques",
  },
  {
    key: "posts",
    label: OVERVIEW_LABELS.postsCount,
    icon: FileText,
    tone: "success",
    href: "/dashboard/posts",
  },
  {
    key: "media",
    label: OVERVIEW_LABELS.mediaCount,
    icon: Images,
    tone: "neutral",
    href: "/dashboard/media",
  },
  {
    key: "pending",
    label: OVERVIEW_LABELS.pendingComments,
    icon: Clock3,
    tone: "warning",
    href: "/dashboard/comments?status=PENDING",
  },
];

export const OVERVIEW_ACTIVITY_WEEKS = 12;
export const OVERVIEW_PENDING_LIMIT = 5;
export const OVERVIEW_RECENT_POSTS_LIMIT = 5;
