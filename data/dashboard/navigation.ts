import type { ComponentType, SVGProps } from "react";
import {
  FileText,
  FolderTree,
  HelpCircle,
  Images,
  LayoutDashboard,
  ListTree,
  MessagesSquare,
  Plus,
  Settings,
  Award,
  Swords,
  StickyNote,
  Tag as TagIcon,
} from "lucide-react";

export type DashboardNavIcon = ComponentType<SVGProps<SVGSVGElement>>;

export interface DashboardNavItem {
  href: string;
  label: string;
  Icon: DashboardNavIcon;
  badgeKey?: "pendingComments";
  exact?: boolean;
}

export interface DashboardNavSection {
  label: string;
  items: DashboardNavItem[];
}

export const DASHBOARD_NAV_PRIMARY: DashboardNavItem = {
  href: "/dashboard",
  label: "نمای کلی",
  Icon: LayoutDashboard,
  exact: true,
};

export const DASHBOARD_NAV_SECTIONS: DashboardNavSection[] = [
  {
    label: "محتوا",
    items: [
      { href: "/dashboard/techniques", label: "فن ها", Icon: Swords },
      { href: "/dashboard/techniques/families", label: "خانواده های فن", Icon: FolderTree },
      { href: "/dashboard/belts", label: "کمربندها", Icon: Award },
      { href: "/dashboard/posts", label: "مقالات", Icon: FileText },
      { href: "/dashboard/pages", label: "برگه ها", Icon: StickyNote },
      { href: "/dashboard/menus", label: "منوها", Icon: ListTree },
      { href: "/dashboard/media", label: "رسانه ها", Icon: Images },
    ],
  },
  {
    label: "ساختار و برچسب ها",
    items: [
      { href: "/dashboard/categories", label: "دسته بندی ها", Icon: FolderTree },
      { href: "/dashboard/tags", label: "برچسب ها", Icon: TagIcon },
    ],
  },
  {
    label: "تعامل کاربران",
    items: [
      { href: "/dashboard/comments", label: "دیدگاه ها", Icon: MessagesSquare, badgeKey: "pendingComments" },
      { href: "/dashboard/faqs", label: "سوالات متداول", Icon: HelpCircle },
    ],
  },
  {
    label: "سیستم",
    items: [{ href: "/dashboard/settings", label: "تنظیمات سایت", Icon: Settings }],
  },
];

export const DASHBOARD_NAV_ITEMS: DashboardNavItem[] = [
  DASHBOARD_NAV_PRIMARY,
  ...DASHBOARD_NAV_SECTIONS.flatMap((section) => section.items),
];

export const DASHBOARD_QUICK_ACTIONS: DashboardNavItem[] = [
  { href: "/dashboard/techniques/new", label: "فن جدید", Icon: Plus },
  { href: "/dashboard/posts/new", label: "مقاله جدید", Icon: Plus },
  { href: "/dashboard/pages/new", label: "برگه جدید", Icon: Plus },
  { href: "/dashboard/categories/new", label: "دسته بندی جدید", Icon: Plus },
  { href: "/dashboard/tags/new", label: "برچسب جدید", Icon: Plus },
];

export const DASHBOARD_CREATE_LABELS: Record<string, string> = {
  techniques: "فن جدید",
  posts: "مقاله جدید",
  pages: "برگه جدید",
  categories: "دسته بندی جدید",
  tags: "برچسب جدید",
};

export const DASHBOARD_ROUTE_LABELS = {
  new: "جدید",
  edit: "ویرایش",
  trash: "حذف شده ها",
  detail: "جزئیات",
} as const;

export function isDashboardNavItemActive(pathname: string, item: DashboardNavItem) {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}
