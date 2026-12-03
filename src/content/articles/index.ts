import { blogPosts } from "../site-content";
import type { Article } from "./types";
import { drafts } from "./posts";
import { legacyUpgrades } from "./legacy-upgrades";

export * from "./types";
export { authors } from "./authors";

const categoryService: Record<string, string> = {
  "AI Business Automation": "ai-automation",
  "AI Chatbot Development": "ai-chatbot-development",
  "CRM Automation": "crm-automation",
};

/**
 * Legacy starter posts (published before the editorial workflow existed).
 * Flagged humanApproved:false — they MUST get a human review before the custom domain launches (see seo/reports/launch-checklist.md).
 */
const seoTitles: Record<string, string> = { "ai-chatbot-vs-ai-receptionist": "AI Chatbot vs AI Receptionist: Which Do You Need?" };

const legacy: Article[] = blogPosts.map((p) => {
  const { appendBody, ...up } = legacyUpgrades[p.slug] ?? {};
  return {
    ...p,
    seoTitle: seoTitles[p.slug],
    status: "Published" as const,
    author: "editorial",
    service: categoryService[p.category],
    review: up.updated
      ? { humanApproved: true, reviewer: "Shahid Iqbal (owner)", date: "2026-12-03", notes: "Legacy post upgraded and approved by the owner" }
      : { humanApproved: false, notes: "Legacy post — needs human review" },
    ...up,
    body: [...p.body, ...(appendBody ?? [])],
  };
});

export const allArticles: Article[] = [...legacy, ...drafts];

/**
 * Build date (YYYY-MM-DD, UTC), inlined at build time by next.config.ts.
 * Approved articles with a future `date` stay hidden until a build on/after that date —
 * a daily scheduled redeploy publishes them on schedule (drip publishing).
 */
const BUILD_DATE = process.env.BUILD_DATE ?? "9999-12-31";

/** Publish gate: status Published AND (legacy or human-approved) AND publish date reached. */
export const isPublic = (a: Article) =>
  a.status === "Published" && (legacy.includes(a) || a.review?.humanApproved === true) && a.date <= BUILD_DATE;

/** Approved and waiting for their publish date (for the admin calendar). */
export const isScheduled = (a: Article) =>
  a.status === "Published" && a.review?.humanApproved === true && a.date > BUILD_DATE;

export const publishedArticles = () => allArticles.filter(isPublic).sort((a, b) => b.date.localeCompare(a.date));
export const getArticle = (slug: string) => allArticles.find((a) => a.slug === slug);
export const getPublishedArticle = (slug: string) => publishedArticles().find((a) => a.slug === slug);

/** Published guides for a solution page (articles tagged with that solution), newest first. */
export const articlesForSolution = (slug: string, limit = 6) =>
  publishedArticles().filter((a) => a.solutions?.includes(slug)).slice(0, limit);

/** Published guides for an industry page: tagged with the industry or linking to its page. */
export const articlesForIndustry = (slug: string, limit = 6) =>
  publishedArticles()
    .filter((a) => a.industries?.includes(slug) || JSON.stringify(a.body).includes(`/industries/${slug})`))
    .slice(0, limit);
