import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { solutions } from "@/content/solutions";
import { blogPosts } from "@/content/site-content";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["/", "/services", "/industries", "/solutions", "/pricing", "/about", "/case-studies", "/portfolio", "/blog", "/faq", "/contact", "/book-a-call", "/privacy-policy", "/terms", "/cookie-policy"];
  return [
    ...staticPaths.map((p) => ({ url: absoluteUrl(p), changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: absoluteUrl(`/services/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.9 })),
    ...industries.map((s) => ({ url: absoluteUrl(`/industries/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...solutions.map((s) => ({ url: absoluteUrl(`/solutions/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...blogPosts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}`), lastModified: p.date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
