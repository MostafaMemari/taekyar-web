"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

const HASH_WAIT_MS = 5000;

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

function scrollToTop(behavior: ScrollBehavior = scrollBehavior()) {
  window.scrollTo({ top: 0, left: 0, behavior });
}

function hashTarget(hash: string) {
  if (!hash || hash === "#") return null;
  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    return null;
  }
  return document.getElementById(id);
}

function alignHashTarget(hash: string, behavior: ScrollBehavior, onMissing?: () => void) {
  let cancelled = false;
  let observer: MutationObserver | null = null;
  let timeout = 0;
  let frame = 0;
  let interacted = false;

  const cleanup = () => {
    observer?.disconnect();
    window.clearTimeout(timeout);
    window.cancelAnimationFrame(frame);
    window.removeEventListener("wheel", markInteraction);
    window.removeEventListener("touchmove", markInteraction);
    window.removeEventListener("keydown", markInteraction);
  };

  const markInteraction = () => {
    interacted = true;
    cleanup();
  };

  const scroll = (target: HTMLElement) => {
    frame = window.requestAnimationFrame(() => {
      frame = window.requestAnimationFrame(() => {
        if (cancelled || interacted || window.location.hash !== hash) return;
        target.scrollIntoView({ behavior, block: "start" });
        cleanup();
      });
    });
  };

  const check = () => {
    if (cancelled || interacted) return true;
    const target = hashTarget(hash);
    if (!target) return false;
    scroll(target);
    return true;
  };

  window.addEventListener("wheel", markInteraction, { passive: true });
  window.addEventListener("touchmove", markInteraction, { passive: true });
  window.addEventListener("keydown", markInteraction);

  if (!check()) {
    observer = new MutationObserver(() => {
      if (check()) observer?.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    timeout = window.setTimeout(() => {
      cleanup();
      if (!cancelled && !interacted && window.location.hash === hash) onMissing?.();
    }, HASH_WAIT_MS);
  }

  return () => {
    cancelled = true;
    cleanup();
  };
}

export function ScrollReset() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();
  const previousRoute = useRef<{ pathname: string; search: string } | null>(null);
  const historyNavigationAt = useRef(0);

  useEffect(() => {
    const markHistoryNavigation = () => {
      historyNavigationAt.current = Date.now();
    };

    const handleSameRouteClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const destination = new URL(anchor.href, window.location.href);
      if (
        destination.origin !== window.location.origin ||
        destination.pathname !== window.location.pathname ||
        destination.search !== window.location.search ||
        destination.hash
      ) {
        return;
      }

      event.preventDefault();
      if (window.location.hash) {
        window.history.pushState(null, "", `${destination.pathname}${destination.search}`);
      }
      scrollToTop();
    };

    const handleHashChange = () => {
      const hash = window.location.hash;
      if (!hash || hashTarget(hash)) return;
      alignHashTarget(hash, scrollBehavior(), () => scrollToTop());
    };

    window.addEventListener("popstate", markHistoryNavigation);
    window.addEventListener("hashchange", handleHashChange);
    document.addEventListener("click", handleSameRouteClick, true);
    return () => {
      window.removeEventListener("popstate", markHistoryNavigation);
      window.removeEventListener("hashchange", handleHashChange);
      document.removeEventListener("click", handleSameRouteClick, true);
    };
  }, []);

  useEffect(() => {
    const previous = previousRoute.current;
    previousRoute.current = { pathname, search };
    const hash = window.location.hash;

    if (!previous) {
      if (!hash) return;
      return alignHashTarget(hash, "auto", () => scrollToTop("auto"));
    }

    const isHistoryNavigation = Date.now() - historyNavigationAt.current < 1000;
    if (isHistoryNavigation) {
      historyNavigationAt.current = 0;
      return;
    }

    if (previous.pathname === pathname && previous.search === search) return;

    if (hash) {
      return alignHashTarget(hash, scrollBehavior(), () => scrollToTop());
    }

    if (previous.pathname !== pathname) {
      const frame = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => scrollToTop());
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [pathname, search]);

  return null;
}
