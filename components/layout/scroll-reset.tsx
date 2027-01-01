"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

function scrollToTopSmoothly() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, left: 0, behavior: reducedMotion ? "auto" : "smooth" });
}

export function ScrollReset() {
  const pathname = usePathname();
  const isHistoryNavigation = useRef(false);
  const previousPathname = useRef<string | null>(null);

  useEffect(() => {
    const markHistoryNavigation = () => {
      isHistoryNavigation.current = true;
    };

    window.addEventListener("popstate", markHistoryNavigation);
    return () => window.removeEventListener("popstate", markHistoryNavigation);
  }, []);

  useEffect(() => {
    const previous = previousPathname.current;
    previousPathname.current = pathname;

    if (isHistoryNavigation.current) {
      isHistoryNavigation.current = false;
      return;
    }

    if (previous === null || previous === pathname) return;

    if (window.location.hash) return;

    scrollToTopSmoothly();
  }, [pathname]);

  return null;
}
