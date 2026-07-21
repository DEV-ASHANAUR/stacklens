"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";

const SCROLL_KEY = "stacklens-scroll-y";

export function saveScrollForLocaleSwitch() {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
}

export function ScrollRestorer() {
  const locale = useLocale();

  useEffect(() => {
    const raw = sessionStorage.getItem(SCROLL_KEY);
    if (raw === null) return;

    const y = Number(raw);
    sessionStorage.removeItem(SCROLL_KEY);

    const restore = () => window.scrollTo({ top: y, left: 0, behavior: "instant" });
    restore();
    requestAnimationFrame(restore);
    const t1 = window.setTimeout(restore, 50);
    const t2 = window.setTimeout(restore, 150);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [locale]);

  return null;
}
