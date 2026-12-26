"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, useEffect, useLayoutEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import type {} from "react/canary";

// Snapshot transitions can swallow a second tap while the first page slides.
// Keep the same React tree when the viewport or input device changes.
const desktopMotion = "(min-width: 701px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
function subscribeToMotion(notify: () => void) {
  const media = window.matchMedia(desktopMotion);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}
const useSnapshots = () => useSyncExternalStore(subscribeToMotion,
  () => window.matchMedia(desktopMotion).matches, () => false);

export function WindowContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const snapshots = useSnapshots();
  const content = useRef<HTMLDivElement>(null);
  const positions = useRef(new Map<string, number>());
  const historyTarget = useRef<string | null>(null);

  useEffect(() => {
    function rememberHistoryTarget() {
      historyTarget.current = window.location.pathname;
    }
    window.addEventListener("popstate", rememberHistoryTarget);
    return () => window.removeEventListener("popstate", rememberHistoryTarget);
  }, []);

  useLayoutEffect(() => {
    // The persistent desktop owns scrolling. New pages start at the top;
    // Back/Forward restores this window's reading position. Hash links retain
    // the browser's anchor behavior (including the expandable project archive).
    if (content.current && !window.location.hash) {
      content.current.scrollTop = historyTarget.current === pathname
        ? positions.current.get(pathname) ?? 0
        : 0;
    }
    historyTarget.current = null;
  }, [pathname]);

  return (
    <ViewTransition name="portfolio-screen" default="none"
      update={snapshots ? { "folder-back": "md-backward", default: "md-forward" } : "none"}>
      <div id="window-content" className="md-window-content" ref={content} role="region" aria-label="Window content" tabIndex={0} onScroll={event => { positions.current.set(pathname, event.currentTarget.scrollTop); }}>
        {children}
      </div>
    </ViewTransition>
  );
}
