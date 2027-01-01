"use client";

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
  children,
}: {
  appDownloadUrl: string;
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
    window.localStorage.setItem("taekyar-theme", theme === "dark" ? "light" : "dark");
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
        <header>
          <div className="wrap hbar">
            <Link className="logo" href="/">
              <span className="mark"><i></i><i></i><i></i></span>
              <span>تک یار<small>مرجع تکواندو</small></span>
            </Link>
            <button className="burger" aria-label="باز کردن منو" onClick={() => setMenuOpen((v) => !v)}>☰</button>
            <nav className={`main${menuOpen ? " open" : ""}`} id="mainNav">
              <Link href="/techniques" onClick={() => setMenuOpen(false)}>فن‌ها و پومسه</Link>
              <Link href="/#belts" onClick={() => setMenuOpen(false)}>کمربندها</Link>
              <Link href="/#tools" onClick={() => setMenuOpen(false)}>تمرین و ابزار</Link>
              <Link href="/blog" onClick={() => setMenuOpen(false)}>مجله</Link>
              <Link href="/#app" onClick={() => setMenuOpen(false)}>اپ تک یار</Link>
            </nav>
            <button className="theme-toggle" type="button" aria-label={theme === "dark" ? "حالت روشن" : "حالت تاریک"} aria-pressed={theme === "dark"} onClick={toggleTheme}>{theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}</button>
            <a className="btn btn-red" href={appDownloadUrl} target="_blank" rel="noopener">دانلود اپ</a>
          </div>
        </header>
        {children}
        <footer>
          <div className="wrap foot-grid">
            <div>
              <Link className="logo" href="/">
                <span className="mark"><i></i><i></i><i></i></span>
                <span>تک یار<small>مرجع تکواندو</small></span>
              </Link>
              <p>مرجع فارسی فن‌ها، پومسه و کمربندهای تکواندو؛ برای هنرجو، مربی و عاشقان این ورزش.</p>
            </div>
            <div className="foot-links">
              <Link href="/techniques">فن‌ها و پومسه</Link>
              <Link href="/#belts">کمربندها</Link>
              <Link href="/#tools">ابزارها</Link>
              <Link href="/blog">مجله</Link>
              <a href={appDownloadUrl} target="_blank" rel="noopener">اپ تک یار</a>
            </div>
          </div>
        </footer>
        <div className={`toast${toast ? " show" : ""}`} role="status">{toast}</div>
      </div>
    </ToastContext.Provider>
  );
}
