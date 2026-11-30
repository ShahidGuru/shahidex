import { blogPosts } from "../site-content";
import type { Article } from "./types";
import { drafts } from "./posts";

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

const legacy: Article[] = blogPosts.map((p) => ({
  ...p,
  seoTitle: seoTitles[p.slug],
  status: "Published" as const,
  author: "editorial",
  service: categoryService[p.category],
  review: { humanApproved: false, notes: "Legacy post — needs human review" },
}));

export const allArticles: Article[] = [...legacy, ...drafts];

/** Publish gate: status Published AND (legacy or human-approved). */
export const isPublic = (a: Article) => a.status === "Published" && (legacy.includes(a) || a.review?.humanApproved === true);

export const publishedArticles = () => allArticles.filter(isPublic).sort((a, b) => b.date.localeCompare(a.date));
export const getArticle = (slug: string) => allArticles.find((a) => a.slug === slug);
export const getPublishedArticle = (slug: string) => publishedArticles().find((a) => a.slug === slug);
