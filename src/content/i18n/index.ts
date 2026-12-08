import type { LocaleCode, LocaleContent, LocalizedService } from "./types";
import { LOCALIZED_SERVICES } from "./types";
import { de } from "./de";
import { fr } from "./fr";
import { it } from "./it";

export * from "./types";

export const locales: LocaleContent[] = [de, fr, it];
export const getLocale = (code: string) => locales.find((l) => l.code === code);
export const reviewedLocales = () => locales.filter((l) => l.reviewed);
export const isLocalizedService = (slug: string): slug is LocalizedService => (LOCALIZED_SERVICES as readonly string[]).includes(slug);

/**
 * hreflang alternates for a page. `enPath` is the English page; each reviewed locale adds its own path.
 * Unreviewed locales are never advertised to search engines.
 */
export function languageAlternates(enPath: string, localePath: (code: LocaleCode) => string | null) {
  const langs: Record<string, string> = { en: enPath, "x-default": enPath };
  for (const l of reviewedLocales()) {
    const p = localePath(l.code);
    if (p) langs[l.hrefLang] = p;
  }
  return Object.keys(langs).length > 2 ? langs : undefined;
}

/** Translate delivery strings like "3–5 days", "1 week", "1–2 weeks". */
export function localizeDelivery(text: string, l: LocaleContent) {
  return text
    .replace(/\bweeks\b/g, l.ui.weeks)
    .replace(/\bweek\b/g, l.ui.week)
    .replace(/\bdays\b/g, l.ui.days);
}
