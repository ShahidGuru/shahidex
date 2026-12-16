import { site } from "@/config/site";
import { services } from "@/content/services";
import { solutions } from "@/content/solutions";
import { industries } from "@/content/industries";
import { publishedArticles } from "@/content/articles";
import { servicePricing } from "@/content/service-pricing";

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
    `Full reference with every direct answer, FAQ and price: ${u("/llms-full.txt")}`,
    "",
    `${site.name} is founded and run by ${site.founder.name}. Remote-first, serving clients in ${site.markets.slice(0, -1).join(", ")} and worldwide. Prices are published per service on the pricing page.`,
    "",
    "## Company facts",
    `- Name: ${site.name} (${site.url})`,
    `- What it does: AI automation agency — AI chatbots, AI receptionists, AI agents, CRM automation, workflow automation (n8n, Make, Zapier, Power Automate) and API integrations for small and mid-sized service businesses.`,
    `- Founder: ${site.founder.name}. Founded 2026. Remote-first; based in Pakistan, working with clients in the US, UK, Canada, Australia, Europe (Germany, France, Italy) and the Middle East (UAE, Saudi Arabia, Qatar, Israel).`,
    `- Contact: ${site.contact.email} · WhatsApp +${site.contact.whatsapp} · Book a free 30-minute call: ${u("/book-a-call")}`,
    `- How projects work: free discovery call → fixed-scope quote → build in the client's own accounts → testing on real examples → handover with documentation and a support period.`,
    `- Profiles: ${[...site.socials, ...site.listings].filter((s) => s.href).map((s) => `${s.label} ${s.href}`).join(" · ")}`,
    "",
    "## Starting prices (USD, one-off unless stated; third-party subscriptions billed separately)",
    ...services.filter((s) => servicePricing[s.slug]).map((s) => `- ${s.title}: ${servicePricing[s.slug].map((p) => `${p.name} $${p.price}${p.billing === "monthly" ? "/month" : ""}`).join(", ")} — ${u(`/services/${s.slug}`)}`),
    "",
    "## Key pages",
    `- [Services](${u("/services")}): all automation services and packages`,
    `- [Pricing](${u("/pricing")}): published starting prices per service`,
    `- [About](${u("/about")}): the company and founder`,
    `- [Resources](${u("/resources")}): Knowledge Centre, workflow examples and ROI calculator`,
    `- [Free n8n templates](${u("/resources/n8n-templates")}): downloadable n8n workflows for instant AI lead reply, Twilio missed-call text-back and AI Gmail triage`,
    `- [Free real estate lead tracker](${u("/resources/real-estate-lead-tracker")}): Google Sheets and Excel tracker for leads, follow-ups, deals and commission`,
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
    `- [Education](${u("/industries/education")}): booking, admissions, e-signed consent forms, course setup and accessible PDFs for tutors, schools and course creators`,
    "",
    ...[...byCategory].flatMap(([cat, list]) => [`## Guides: ${cat}`, ...list.map((a) => `- [${a.title}](${u(`/blog/${a.slug}`)}): ${a.excerpt}`), ""]),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
