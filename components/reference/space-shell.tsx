"use client";

import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, Mail, Menu, Moon, Send, Sun, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore } from "react";
import "./space.css";
import "./reference-pages.css";
import { InstagramIcon, XIcon, YoutubeIcon } from "@/components/shared/icons";
import type { SiteSocialLink } from "@/lib/site/site-settings";
import type { MenuItemNode } from "@/lib/site/menu";
import { Badge } from "@/components/ui/badge";
import { useTodayPractice } from "@/hooks/use-today-practice";
import { toFaDigits } from "@/lib/utils";

const SOCIAL_ICONS = { instagram: InstagramIcon, telegram: Send, youtube: YoutubeIcon, x: XIcon } as const;
const NAV_ITEMS = [
  { href: "/techniques", label: "فن ها و پومسه" },
  { href: "/belts", label: "کمربندها" },
  { href: "/blog", label: "مجله" },
  { href: "/app", label: "اپ تک یار" },
] as const;

const FOOTER_QUICK = [
  { href: "/techniques", label: "فن ها و پومسه" },
  { href: "/belts", label: "کمربندها" },
  { href: "/blog", label: "مجله تک یار" },
  { href: "/faq", label: "پرسش های متداول" },
] as const;

const FOOTER_BLOG = [
  { href: "/app", label: "اپ تک یار" },
  { href: "/about", label: "درباره تک یار" },
  { href: "/collab", label: "همکاری با ما" },
] as const;

const LEGACY_NAV_LABELS = new Set(["خانه", "وبلاگ", "دانشنامه فن ها", "درباره ما", "تماس با ما"]);

function flattenMenu(items: MenuItemNode[] | undefined, fallback: readonly { href: string; label: string }[]) {
  if (!items || items.length === 0) return [...fallback];
  const flat = items.flatMap((item) => [
    { href: item.href, label: item.title },
    ...item.children.map((child) => ({ href: child.href, label: child.title })),
  ]);
  const legacyCount = flat.filter((item) => LEGACY_NAV_LABELS.has(item.label)).length;
  if (legacyCount >= 3) return [...fallback];
  return flat;
}

const ToastContext = createContext<(message: string) => void>(() => {});

export function useSpaceToast() {
  return useContext(ToastContext);
}

export function SpaceShell({
  appDownloadUrl,
  siteName = "تک یار",
  siteDescription,
  logoUrl,
  logoAlt,
  socials = [],
  headerMenu,
  mobileMenu,
  footerQuickMenu,
  footerBlogMenu,
  children,
}: {
  appDownloadUrl: string;
  siteName?: string;
  siteDescription?: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  socials?: SiteSocialLink[];
  headerMenu?: MenuItemNode[];
  mobileMenu?: MenuItemNode[];
  footerQuickMenu?: MenuItemNode[];
  footerBlogMenu?: MenuItemNode[];
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const desktopNav = flattenMenu(headerMenu, NAV_ITEMS);
  const mobileNav = flattenMenu(mobileMenu, desktopNav);
  const footerQuick = flattenMenu(footerQuickMenu, FOOTER_QUICK);
  const footerBlog = flattenMenu(footerBlogMenu, FOOTER_BLOG);
  const [menuOpen, setMenuOpen] = useState(false);
  const todayItems = useTodayPractice();
  const todayCount = todayItems?.length ?? null;
  const theme = useSyncExternalStore(
    (onChange) => {
      window.addEventListener("taekyar-theme-change", onChange);
      return () => window.removeEventListener("taekyar-theme-change", onChange);
    },
    () => (window.localStorage.getItem("taekyar-theme") === "dark" ? "dark" : "light"),
    () => "light",
  );

  const toggleTheme = useCallback(() => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem("taekyar-theme", nextTheme);
    document.documentElement.dataset.taekyarTheme = nextTheme;
    window.dispatchEvent(new Event("taekyar-theme-change"));
  }, [theme]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = previousOverflow; };
  }, [menuOpen]);
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 3200);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      <div className="space-ref" data-theme={theme}>
        <header className="site-header">
          <div className="wrap hbar">
            <Link className="logo" href="/">
              {logoUrl ? (
                <Image src={logoUrl} alt={logoAlt || siteName} width={44} height={44} unoptimized style={{ width: 44, height: 44, objectFit: "contain" }} />
              ) : (
                <span className="mark"><i></i><i></i><i></i></span>
              )}
              <span className="logo-name">{siteName}</span>
            </Link>
            <nav className="main" aria-label="منوی اصلی">
              {desktopNav.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link key={`${item.href}-${item.label}`} href={item.href} aria-current={active ? "page" : undefined}>
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="header-actions">
              <Link
                href="/today"
                aria-current={pathname === "/today" ? "page" : undefined}
                aria-label={todayCount === null ? "تمرین امروز" : `تمرین امروز، ${toFaDigits(todayCount)} تمرین`}
                className="flex h-11 shrink-0 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 font-extrabold text-[var(--ink)] transition-colors hover:bg-[var(--surface2)]"
              >
                <CalendarCheck aria-hidden="true" className="size-5 shrink-0" />
                <span className="hidden min-[1100px]:inline">تمرین امروز</span>
                <Badge aria-hidden="true" className={`h-6 min-w-6 rounded-full px-1.5 text-xs font-black ${todayCount === null ? "opacity-0" : ""}`}>
                  {todayCount === null ? "۰" : toFaDigits(todayCount)}
                </Badge>
              </Link>
              {appDownloadUrl ? <a className="btn btn-red header-cta" href={appDownloadUrl} target="_blank" rel="noopener noreferrer">دانلود تک یار</a> : <Link className="btn btn-red header-cta" href="/app">دانلود تک یار</Link>}
              <button className="theme-toggle" type="button" aria-label={theme === "dark" ? "حالت روشن" : "حالت تاریک"} aria-pressed={theme === "dark"} onClick={toggleTheme}>{theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}</button>
              <button className="burger" type="button" aria-label={menuOpen ? "بستن منو" : "باز کردن منو"} aria-expanded={menuOpen} aria-controls="mainNav" onClick={() => setMenuOpen((v) => !v)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
            </div>
          </div>
        </header>
        <div className={`mobile-nav-backdrop${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen(false)} aria-hidden="true" />
        <nav className={`mobile-nav${menuOpen ? " open" : ""}`} id="mainNav" aria-label="منوی اصلی موبایل" aria-hidden={!menuOpen}>
          <div className="mobile-nav-head">
            <span className="logo"><span className="mark"><i></i><i></i><i></i></span><span className="logo-name">{siteName}</span></span>
            <button className="mobile-nav-close" type="button" aria-label="بستن منو" onClick={() => setMenuOpen(false)}><X size={22} /></button>
          </div>
          <div className="mobile-nav-links">
            {mobileNav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link key={`${item.href}-${item.label}`} href={item.href} aria-current={active ? "page" : undefined} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? undefined : -1}>
                  {item.label}
                </Link>
              );
            })}
            <Link href="/today" aria-current={pathname === "/today" ? "page" : undefined} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? undefined : -1} className="flex items-center gap-2">
              <CalendarCheck aria-hidden="true" className="size-5 shrink-0" />
              <span className="flex-1">تمرین امروز</span>
              <Badge aria-hidden="true" className={`h-6 min-w-6 rounded-full px-1.5 text-xs font-black ${todayCount === null ? "opacity-0" : ""}`}>
                {todayCount === null ? "۰" : toFaDigits(todayCount)}
              </Badge>
            </Link>
          </div>
          <div className="mobile-nav-actions">
            {appDownloadUrl ? <a className="btn btn-red mobile-nav-cta" href={appDownloadUrl} target="_blank" rel="noopener noreferrer" tabIndex={menuOpen ? undefined : -1}>دانلود تک یار</a> : <Link className="btn btn-red mobile-nav-cta" href="/app" onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? undefined : -1}>دانلود تک یار</Link>}
            <button className="theme-toggle mobile-nav-theme" type="button" aria-label={theme === "dark" ? "حالت روشن" : "حالت تاریک"} aria-pressed={theme === "dark"} onClick={toggleTheme} tabIndex={menuOpen ? undefined : -1}>{theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}</button>
          </div>
        </nav>
        {children}
        <footer className="site-footer">
          <div className="wrap">
            <div className="foot-grid">
              <div className="foot-brand">
                <Link className="logo" href="/">
                  {logoUrl ? (
                    <Image src={logoUrl} alt={logoAlt || siteName} width={44} height={44} unoptimized style={{ width: 44, height: 44, objectFit: "contain" }} />
                  ) : (
                    <span className="mark"><i></i><i></i><i></i></span>
                  )}
                  <span className="logo-name">{siteName}</span>
                </Link>
                <p>{siteDescription ?? "مرجع فارسی فن ها، پومسه و کمربندهای تکواندو برای هنرجو و مربی؛ برای یادگیری روشن و تمرین روزانه."}</p>
                {socials.length > 0 ? (
                  <div className="foot-socials" aria-label="شبکه های اجتماعی تک یار">
                    {socials.map(({ label, href, iconName }) => {
                      const Icon = SOCIAL_ICONS[iconName];
                      return (
                        <a key={iconName} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                          <Icon className="size-5" />
                        </a>
                      );
                    })}
                  </div>
                ) : null}
              </div>
              <nav className="foot-col" aria-label="مرجع تکواندو">
                <h2>مرجع تکواندو</h2>
                {footerQuick.map((item) => <Link key={`${item.href}-${item.label}`} href={item.href}>{item.label}</Link>)}
              </nav>
              <nav className="foot-col" aria-label="درباره تک یار">
                <h2>تک یار</h2>
                {footerBlog.map((item) => <Link key={`${item.href}-${item.label}`} href={item.href}>{item.label}</Link>)}
                {appDownloadUrl ? <a href={appDownloadUrl} target="_blank" rel="noopener noreferrer">دانلود تک یار</a> : <Link href="/app">دانلود تک یار</Link>}
              </nav>
              <div className="foot-col">
                <h2>تماس و پشتیبانی</h2>
                <Link href="/contact"><Mail aria-hidden="true" className="size-4" /> ارسال پیام</Link>
                <Link href="/contact?subject=همکاری">درخواست همکاری</Link>
                <Link href="/faq">پاسخ پرسش های رایج</Link>
                <p className="foot-note">برای اصلاح یک فن یا پیشنهاد مقاله، از صفحه تماس پیام بفرست.</p>
              </div>
            </div>
            <div className="foot-bottom">
              <p>© {toFaDigits(new Date().getFullYear())} {siteName}؛ همه حقوق محفوظ است.</p>
              <div className="foot-bottom-links">
                <Link href="/about">درباره ما</Link>
                <Link href="/contact">تماس</Link>
                <Link href="/faq">پرسش ها</Link>
              </div>
              <div className="foot-trust" aria-label="جای نماد اعتماد الکترونیکی">
                <span>نماد اعتماد الکترونیکی</span>
              </div>
            </div>
          </div>
        </footer>
        <div className={`toast${toast ? " show" : ""}`} role="status">{toast}</div>
      </div>
    </ToastContext.Provider>
  );
}
