"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Moon, Send, Sun } from "lucide-react";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useRef, useState, useSyncExternalStore } from "react";
import "./space.css";
import "./reference-pages.css";
import { InstagramIcon, XIcon, YoutubeIcon } from "@/components/shared/icons";
import type { SiteSocialLink } from "@/lib/site/site-settings";
import type { MenuItemNode } from "@/lib/site/menu";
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

function flattenMenu(items: MenuItemNode[] | undefined, fallback: readonly { href: string; label: string }[]) {
  if (!items || items.length === 0) return [...fallback];
  return items.flatMap((item) => [
    { href: item.href, label: item.title },
    ...item.children.map((child) => ({ href: child.href, label: child.title })),
  ]);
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
              <span>{siteName}<small>مرجع تکواندو</small></span>
            </Link>
            <button className="burger" aria-label="باز کردن منو" aria-expanded={menuOpen} aria-controls="mainNav" onClick={() => setMenuOpen((v) => !v)} onKeyDown={(e) => { if (e.key === "Escape") setMenuOpen(false); }}>☰</button>
            <nav className={`main${menuOpen ? " open" : ""}`} id="mainNav" aria-label="منوی اصلی">
              {(menuOpen ? mobileNav : desktopNav).map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link key={`${item.href}-${item.label}`} href={item.href} aria-current={active ? "page" : undefined} onClick={() => setMenuOpen(false)}>
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="header-actions">
              <button className="theme-toggle" type="button" aria-label={theme === "dark" ? "حالت روشن" : "حالت تاریک"} aria-pressed={theme === "dark"} onClick={toggleTheme}>{theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}</button>
              {appDownloadUrl ? <a className="btn btn-red" href={appDownloadUrl} target="_blank" rel="noopener noreferrer">دانلود اپ</a> : <Link className="btn btn-red" href="/contact">تماس با ما</Link>}
            </div>
          </div>
        </header>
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
                  <span>{siteName}<small>مرجع تکواندو</small></span>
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
                {appDownloadUrl ? <a href={appDownloadUrl} target="_blank" rel="noopener noreferrer">دانلود اپ</a> : <Link href="/techniques">شروع یادگیری</Link>}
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
              <div>
                <Link href="/about">درباره ما</Link>
                <Link href="/contact">تماس</Link>
                <Link href="/faq">پرسش ها</Link>
              </div>
            </div>
          </div>
        </footer>
        <div className={`toast${toast ? " show" : ""}`} role="status">{toast}</div>
      </div>
    </ToastContext.Provider>
  );
}
