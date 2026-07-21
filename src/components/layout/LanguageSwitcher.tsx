"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { saveScrollForLocaleSwitch } from "@/components/layout/ScrollRestorer";
import { cn } from "@/lib/cn";

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  function switchLocale(next: Locale) {
    if (next === locale) return;
    saveScrollForLocaleSwitch();
    router.replace(pathname, { locale: next, scroll: false });
  }

  return (
    <div
      className="inline-flex items-center rounded-full border border-line bg-bg-elevated/80 p-1 text-sm shadow-sm"
      role="group"
      aria-label="Language"
    >
      {routing.locales.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => switchLocale(item)}
          className={cn(
            "rounded-full px-3 py-1.5 font-medium transition-all",
            locale === item
              ? "bg-lens text-white shadow-sm"
              : "text-ink-muted hover:text-ink",
          )}
        >
          {item === "bn" ? "বাংলা" : "English"}
        </button>
      ))}
    </div>
  );
}
