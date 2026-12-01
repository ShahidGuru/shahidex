import { describe, expect, it } from "vitest";
import { allArticles, isPublic, publishedArticles, EDITORIAL_STATUSES } from "@/content/articles";
import { services } from "@/content/services";
import { solutions } from "@/content/solutions";
import { industries } from "@/content/industries";
import { integrations } from "@/content/integrations";

const known = new Set([
  "/", "/services", "/industries", "/solutions", "/integrations", "/pricing", "/about", "/case-studies", "/portfolio", "/blog", "/faq", "/contact", "/book-a-call", "/privacy-policy", "/resources", "/resources/workflow-examples", "/resources/automation-roi-calculator",
  ...services.map((s) => `/services/${s.slug}`), ...solutions.map((s) => `/solutions/${s.slug}`),
  ...industries.map((s) => `/industries/${s.slug}`), ...integrations.map((s) => `/integrations/${s.slug}`),
  ...allArticles.map((a) => `/blog/${a.slug}`),
]);

describe("editorial workflow", () => {
  it("never publishes unapproved drafts", () => {
    for (const a of allArticles) if (a.status !== "Published") expect(isPublic(a)).toBe(false);
    expect(isPublic({ ...allArticles.at(-1)!, status: "Published", review: { humanApproved: false } })).toBe(false);
    expect(isPublic({ ...allArticles.at(-1)!, status: "Published", review: { humanApproved: true, reviewer: "x" } })).toBe(true);
  });
  it("uses valid statuses, unique slugs and one valid service per article", () => {
    const slugs = allArticles.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const a of allArticles) {
      expect(EDITORIAL_STATUSES).toContain(a.status);
      if (a.service) expect(services.some((s) => s.slug === a.service)).toBe(true);
    }
    expect(publishedArticles().length).toBeGreaterThan(0);
  });
  it("drafts have SEO essentials within limits", () => {
    for (const a of allArticles.filter((x) => x.briefNo)) {
      expect((a.seoTitle ?? a.title).length).toBeLessThanOrEqual(60);
      expect((a.metaDescription ?? a.excerpt).length).toBeLessThanOrEqual(160);
      expect(a.answer?.a.split(/\s+/).length).toBeGreaterThanOrEqual(40);
      expect(a.references?.length).toBeGreaterThan(0);
      expect(a.service).toBeTruthy();
    }
  });
  it("internal links in article bodies point to existing pages", () => {
    for (const a of allArticles) {
      for (const m of JSON.stringify(a.body).matchAll(/\]\((\/[^)\s]*)\)/g)) {
        const path = m[1].split("#")[0];
        expect(known.has(path) || path.startsWith("/blog/"), `${a.slug} → ${path}`).toBe(true);
      }
    }
  });
});
