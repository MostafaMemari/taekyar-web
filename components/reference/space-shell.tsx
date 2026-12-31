"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useRef, useState } from "react";
import "./space.css";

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
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 3200);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      <div className="space-ref">
        <header>
          <div className="wrap hbar">
            <Link className="logo" href="/">
              <span className="mark"><i></i><i></i><i></i></span>
              <span>تک‌یار<small>مرجع تکواندو</small></span>
            </Link>
            <button className="burger" aria-label="باز کردن منو" onClick={() => setMenuOpen((v) => !v)}>☰</button>
            <nav className={`main${menuOpen ? " open" : ""}`} id="mainNav">
              <Link href="/#families" onClick={() => setMenuOpen(false)}>فن‌ها و پومسه</Link>
              <Link href="/#belts" onClick={() => setMenuOpen(false)}>کمربندها</Link>
              <Link href="/#tools" onClick={() => setMenuOpen(false)}>تمرین و ابزار</Link>
              <Link href="/#articles" onClick={() => setMenuOpen(false)}>مجله</Link>
              <Link href="/#app" onClick={() => setMenuOpen(false)}>اپ تک‌یار</Link>
            </nav>
            <a className="btn btn-red" href={appDownloadUrl} target="_blank" rel="noopener">دانلود اپ</a>
          </div>
        </header>
        {children}
        <footer>
          <div className="wrap foot-grid">
            <div>
              <Link className="logo" href="/">
                <span className="mark"><i></i><i></i><i></i></span>
                <span>تک‌یار<small>مرجع تکواندو</small></span>
              </Link>
              <p>مرجع فارسی فن‌ها، پومسه و کمربندهای تکواندو؛ برای هنرجو، مربی و عاشقان این ورزش.</p>
            </div>
            <div className="foot-links">
              <Link href="/#families">فن‌ها و پومسه</Link>
              <Link href="/#belts">کمربندها</Link>
              <Link href="/#tools">ابزارها</Link>
              <Link href="/#articles">مجله</Link>
              <a href={appDownloadUrl} target="_blank" rel="noopener">اپ تک‌یار</a>
            </div>
          </div>
        </footer>
        <div className={`toast${toast ? " show" : ""}`} role="status">{toast}</div>
      </div>
    </ToastContext.Provider>
  );
}
