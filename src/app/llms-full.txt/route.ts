import { site } from "@/config/site";
import { services } from "@/content/services";
import { solutions } from "@/content/solutions";
import { industries } from "@/content/industries";
import { integrations } from "@/content/integrations";
import { publishedArticles } from "@/content/articles";
import { servicePricing, priceLabel } from "@/content/service-pricing";
import type { FAQ } from "@/content/types";

/**
 * /llms-full.txt — the long version of /llms.txt: every direct answer, FAQ and starting price on the site,
 * in plain text, so AI answer engines can quote Shahidex accurately. Generated from site content, so it never drifts.
 */
export function GET() {
  const u = (p: string) => `${site.url}${p}`;
  const qa = (f: FAQ) => [`**Q: ${f.q}**`, f.a, ""];
  const faqsOf = (x: unknown): FAQ[] => ((x as { faqs?: FAQ[] }).faqs ?? []);
  const answerOf = (x: unknown): FAQ | undefined => (x as { answer?: FAQ }).answer;

  const lines: string[] = [
    `# ${site.name} — full reference`,
    "",
    `> ${site.description}`,
    "",
    `Short index: ${u("/llms.txt")}. Founder: ${site.founder.name}. Contact: ${site.contact.email} · Book a free 30-minute call: ${u("/book-a-call")}.`,
    "Shahidex is an independent agency (not an official partner of any vendor). Prices are USD starting prices; third-party subscriptions are billed separately.",
    "",
    "## Services",
    "",
  ];

  for (const s of services) {
    lines.push(`### ${s.title}`, `URL: ${u(`/services/${s.slug}`)}`, s.short, "");
    const a = answerOf(s);
    if (a) lines.push(...qa(a));
    const pk = servicePricing[s.slug];
    if (pk?.length) {
      lines.push("Packages:");
      for (const p of pk) lines.push(`- ${p.name} — ${priceLabel(p)}, ${p.delivery}. Best for: ${p.bestFor}. Includes: ${p.features.join("; ")}.`);
      lines.push("");
    }
    for (const f of faqsOf(s)) lines.push(...qa(f));
  }

  lines.push("## Solutions", "");
  for (const s of solutions) {
    lines.push(`### ${s.name}`, `URL: ${u(`/solutions/${s.slug}`)}`, s.short, "");
    if (s.answer) lines.push(...qa(s.answer));
    lines.push(`How it works: ${s.how.join(" → ")}.`, `Limitations: ${s.limitations.join("; ")}.`, `Human hand-off: ${s.humanHandoff.join("; ")}.`, "");
  }

  lines.push("## Industries", "");
  for (const i of industries) {
    lines.push(`### ${i.name}`, `URL: ${u(`/industries/${i.slug}`)}`, i.short, "");
    const a = answerOf(i);
    if (a) lines.push(...qa(a));
    for (const f of faqsOf(i)) lines.push(...qa(f));
  }

  lines.push("## Platforms", "");
  for (const x of integrations) {
    lines.push(`### ${x.name}`, `URL: ${u(`/integrations/${x.slug}`)}`, x.short, "");
    for (const f of faqsOf(x)) lines.push(...qa(f));
  }

  lines.push("## Guides (direct answers)", "");
  for (const a of publishedArticles()) {
    lines.push(`### ${a.title}`, `URL: ${u(`/blog/${a.slug}`)} · Updated ${a.updated ?? a.date}`);
    if (a.answer) lines.push(...qa(a.answer));
    else lines.push(a.excerpt, "");
    for (const f of (a.faqs ?? []).slice(0, 4)) lines.push(...qa(f));
  }

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
