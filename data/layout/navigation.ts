export interface NavLink {
  href: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { href: "/techniques", label: "فن‌ها و پومسه" },
  { href: "/#belts", label: "کمربندها" },
  { href: "/#tools", label: "ابزارها" },
  { href: "/blog", label: "مجله" },
  { href: "/about", label: "درباره ما" },
];

export const MOBILE_NAV_FALLBACK = navLinks.map(({ href, label }) => ({
  id: -1,
  title: label,
  href,
  children: [],
}));
