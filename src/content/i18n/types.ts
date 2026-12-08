import type { FAQ } from "../types";

export type LocaleCode = "de" | "fr" | "it";

/** Slugs of services that have a translated page in every locale. */
export const LOCALIZED_SERVICES = ["ai-automation", "ai-chatbot-development", "ai-receptionist", "crm-automation", "workflow-automation", "ai-agent-development"] as const;
export type LocalizedService = (typeof LOCALIZED_SERVICES)[number];

export type LocalizedServiceContent = {
  title: string;
  /** ≤ 60 chars */
  seoTitle: string;
  /** ≤ 160 chars */
  metaDescription: string;
  headline: string;
  short: string;
  problem: string;
  explanation: string;
  features: string[];
  benefits: { title: string; text: string }[];
  faqs: FAQ[];
};

export type LocaleContent = {
  code: LocaleCode;
  /** hreflang value, e.g. de-DE */
  hrefLang: string;
  /** Open Graph locale, e.g. de_DE */
  ogLocale: string;
  /** Name of the language in that language, e.g. "Deutsch" */
  languageName: string;
  /**
   * Set to true only after a native speaker has reviewed every text in this file.
   * Until then the locale is noindex, left out of the sitemap and hreflang, and not linked from the site.
   */
  reviewed: boolean;
  ui: {
    home: string;
    services: string;
    pricing: string;
    contact: string;
    bookCall: string;
    bookCallLong: string;
    whatsapp: string;
    email: string;
    from: string;
    oneOff: string;
    perMonth: string;
    delivery: string;
    popular: string;
    problem: string;
    solution: string;
    included: string;
    benefits: string;
    faq: string;
    packages: string;
    learnMore: string;
    allServices: string;
    englishSite: string;
    pricesNote: string;
    days: string;
    week: string;
    weeks: string;
  };
  landing: {
    seoTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    intro: string;
    answer: FAQ;
    whyTitle: string;
    why: { title: string; text: string }[];
    servicesTitle: string;
    processTitle: string;
    process: { title: string; text: string }[];
    pricingTitle: string;
    faqs: FAQ[];
    ctaTitle: string;
    ctaText: string;
    contactTitle: string;
    contactText: string;
  };
  services: Record<LocalizedService, LocalizedServiceContent>;
};
