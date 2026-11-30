import type { FAQ, IconKey } from "../types";

/** Editorial workflow (master prompt §12). Only "Published" articles render publicly or enter the sitemap. */
export const EDITORIAL_STATUSES = [
  "Idea", "Researching", "Brief Approved", "Drafting", "Editorial Review",
  "Fact Checking", "SEO Review", "Approved", "Published", "Needs Updating",
] as const;
export type EditorialStatus = (typeof EDITORIAL_STATUSES)[number];

export type Block =
  | { h2: string }
  | { h3: string }
  | { p: string } // supports inline [text](/path) links
  | { ul: string[] }
  | { ol: string[] }
  | { table: { head: string[]; rows: string[][]; caption?: string } }
  | { callout: string; tone?: "info" | "warn" };

export type Article = {
  slug: string;
  title: string;
  /** <title> override; falls back to title. Keep ≤ 60 chars. */
  seoTitle?: string;
  /** Meta description ≤ 160 chars; falls back to excerpt. */
  metaDescription?: string;
  excerpt: string;
  category: string;
  tags?: string[];
  icon: IconKey;
  date: string; // published (or planned) date
  updated?: string;
  readMins: number;
  status: EditorialStatus;
  /** Human sign-off is mandatory before status may be "Published". */
  review?: { humanApproved: boolean; reviewer?: string; date?: string; notes?: string };
  author: string; // key into authors
  primaryKeyword?: string;
  secondaryKeywords?: string[];
  intent?: "Informational" | "Commercial" | "Transactional" | "Navigational";
  targetCountry?: string;
  briefNo?: number; // link to seo/content/article-briefs.csv
  service?: string; // related service slug (one per article)
  solutions?: string[];
  industries?: string[];
  related?: string[]; // related article slugs
  answer?: FAQ; // direct 40–80 word answer near the top
  keyTakeaways?: string[];
  faqs?: FAQ[];
  references?: { title: string; url: string; accessed?: string }[];
  cta?: { text: string; button: string; href: string };
  research?: { date: string; angle: string; competitorsReviewed?: string[]; keywordSource?: string };
  noindex?: boolean;
  body: Block[];
};

export type Author = { name: string; role: string; bio: string; url?: string; sameAs?: string[]; isPerson: boolean };
