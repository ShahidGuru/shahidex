import { site } from "@/config/site";
import { services } from "@/content/services";
import { solutions } from "@/content/solutions";
import { industries } from "@/content/industries";
import { publishedArticles } from "@/content/articles";

/**
 * /llms.txt — a plain-text map of the site for AI tools that read it (llmstxt.org format).
 * Google Search ignores this file; it is generated from the same content as the site, so it never drifts.
 */
export function GET() {
  const u = (p: string) => `${site.url}${p}`;
  const byCategory = new Map<string, ReturnType<typeof publishedArticles>>();
  for (const a of publishedArticles().sort((x, y) => x.title.localeCompare(y.title))) {
    byCategory.set(a.category, [...(byCategory.get(a.category) ?? []), a]);
  }
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is founded and run by ${site.founder.name}. Remote-first, serving clients in ${site.markets.slice(0, -1).join(", ")} and worldwide. Prices are published per service on the pricing page.`,
    "",
    "## Key pages",
    `- [Services](${u("/services")}): all automation services and packages`,
    `- [Pricing](${u("/pricing")}): published starting prices per service`,
    `- [About](${u("/about")}): the company and founder`,
    `- [Resources](${u("/resources")}): Knowledge Centre, workflow examples and ROI calculator`,
    `- [Contact](${u("/contact")}) · [Book a call](${u("/book-a-call")})`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.title}](${u(`/services/${s.slug}`)}): ${s.short}`),
    "",
    "## Solutions",
    ...solutions.map((s) => `- [${s.name}](${u(`/solutions/${s.slug}`)}): ${s.short}`),
    "",
    "## Industries",
    ...industries.map((s) => `- [${s.name}](${u(`/industries/${s.slug}`)}): ${s.short}`),
    "",
    ...[...byCategory].flatMap(([cat, list]) => [`## Guides: ${cat}`, ...list.map((a) => `- [${a.title}](${u(`/blog/${a.slug}`)}): ${a.excerpt}`), ""]),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
