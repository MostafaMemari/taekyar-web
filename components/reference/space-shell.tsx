"use client";

import Image from "next/image";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { createContext, useCallback, useContext, useRef, useState, useSyncExternalStore } from "react";
import "./space.css";
import "./reference-pages.css";

const ToastContext = createContext<(message: string) => void>(() => {});

export function useSpaceToast() {
  return useContext(ToastContext);
}

export function SpaceShell({
  appDownloadUrl,
  siteName = "تک یار",
  logoUrl,
  logoAlt,
  children,
}: {
  appDownloadUrl: string;
  siteName?: string;
  logoUrl?: string | null;
  logoAlt?: string | null;
  children: React.ReactNode;
}) {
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
            <nav className={`main${menuOpen ? " open" : ""}`} id="mainNav">
              <Link href="/techniques" onClick={() => setMenuOpen(false)}>فن ها و پومسه</Link>
              <Link href="/#belts" onClick={() => setMenuOpen(false)}>کمربندها</Link>
              <Link href="/blog" onClick={() => setMenuOpen(false)}>مجله</Link>
              <Link href="/#app" onClick={() => setMenuOpen(false)}>اپ تک یار</Link>
            </nav>
            <div className="header-actions">
              <button className="theme-toggle" type="button" aria-label={theme === "dark" ? "حالت روشن" : "حالت تاریک"} aria-pressed={theme === "dark"} onClick={toggleTheme}>{theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}</button>
              {appDownloadUrl ? <a className="btn btn-red" href={appDownloadUrl} target="_blank" rel="noopener">دانلود اپ</a> : <Link className="btn btn-red" href="/#app">اپ تک یار</Link>}
            </div>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="wrap foot-grid">
            <div>
              <Link className="logo" href="/">
                {logoUrl ? (
                  <Image src={logoUrl} alt={logoAlt || siteName} width={44} height={44} unoptimized style={{ width: 44, height: 44, objectFit: "contain" }} />
                ) : (
                  <span className="mark"><i></i><i></i><i></i></span>
                )}
                <span>{siteName}<small>مرجع تکواندو</small></span>
              </Link>
              <p>مرجع فارسی فن ها، پومسه و کمربندهای تکواندو برای هنرجو و مربی.</p>
            </div>
            <div className="foot-links">
              <Link href="/techniques">فن ها و پومسه</Link>
              <Link href="/#belts">کمربندها</Link>
              <Link href="/blog">مجله</Link>
              {appDownloadUrl ? <a href={appDownloadUrl} target="_blank" rel="noopener">اپ تک یار</a> : <Link href="/#app">اپ تک یار</Link>}
              <Link href="/about">درباره تک یار</Link>
              <Link href="/contact">تماس</Link>
              <Link href="/collab">همکاری</Link>
              <Link href="/faq">پرسش های متداول</Link>
            </div>
          </div>
        </footer>
        <div className={`toast${toast ? " show" : ""}`} role="status">{toast}</div>
      </div>
    </ToastContext.Provider>
  );
}
