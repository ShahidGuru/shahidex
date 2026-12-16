import { clientCaseStudies } from "@/content/client-case-studies";
import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { solutions } from "@/content/solutions";
import { integrations } from "@/content/integrations";
import { publishedArticles } from "@/content/articles";
import { absoluteUrl } from "@/lib/seo";
import { LOCALIZED_SERVICES, reviewedLocales } from "@/content/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["/", "/services", "/industries", "/solutions", "/integrations", "/pricing", "/about", "/case-studies", "/blog", "/resources", "/resources/workflow-examples", "/resources/automation-roi-calculator", "/resources/n8n-templates", "/resources/real-estate-lead-tracker", "/industries/education", "/faq", "/contact", "/book-a-call", "/privacy-policy", "/terms", "/cookie-policy"];
  return [
    ...staticPaths.map((p) => ({ url: absoluteUrl(p), changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...clientCaseStudies.map((c) => ({ url: absoluteUrl(`/case-studies/${c.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...services.map((s) => ({ url: absoluteUrl(`/services/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.9 })),
    ...industries.map((s) => ({ url: absoluteUrl(`/industries/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...solutions.map((s) => ({ url: absoluteUrl(`/solutions/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...integrations.map((s) => ({ url: absoluteUrl(`/integrations/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...Array.from({ length: Math.max(0, Math.ceil(publishedArticles().length / 24) - 1) }, (_, i) => ({ url: absoluteUrl(`/blog/page/${i + 2}`), changeFrequency: "weekly" as const, priority: 0.4 })),
    ...publishedArticles().map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: p.updated ?? p.date, changeFrequency: "yearly" as const, priority: 0.6 })),
    // Translated pages appear only once a native speaker has reviewed the locale (content/i18n/*.ts `reviewed: true`).
    ...reviewedLocales().flatMap((l) => [
      { url: absoluteUrl(`/${l.code}`), changeFrequency: "monthly" as const, priority: 0.9 },
      ...LOCALIZED_SERVICES.map((slug) => ({ url: absoluteUrl(`/${l.code}/services/${slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ]),
  ];
}
