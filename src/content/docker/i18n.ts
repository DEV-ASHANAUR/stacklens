import type { LocaleText } from "./types";
import type { Locale } from "@/i18n/routing";

export function t(text: LocaleText, locale: Locale): string {
  return text[locale] ?? text.en;
}
