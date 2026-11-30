import plan from "@/content/seo-plan.json";
import { allArticles, isPublic } from "@/content/articles";
import { linkAudit } from "@/lib/link-audit";
import { ContentCalendar, type Row } from "./calendar";

export default function AdminContentPage() {
  const audit = Object.fromEntries(linkAudit().map((r) => [r.slug, r]));
  const bySlug = Object.fromEntries(allArticles.map((a) => [a.slug, a]));
  const rows: Row[] = (plan as { no: number; cluster: string; title: string; slug: string; primary: string; intent: string; priority: string; service: string; status: string; date: string; country: string }[]).map((p) => {
    const a = bySlug[p.slug];
    return {
      ...p,
      status: a ? a.status : p.status,
      drafted: !!a,
      live: a ? isPublic(a) : false,
      approved: a?.review?.humanApproved ?? false,
      inbound: audit[p.slug]?.inboundFromArticles ?? 0,
      links: audit[p.slug]?.internalLinks ?? 0,
    };
  });
  // legacy posts not in the 120 plan
  for (const a of allArticles) if (!rows.some((r) => r.slug === a.slug))
    rows.push({ no: 0, cluster: "Legacy", title: a.title, slug: a.slug, primary: a.primaryKeyword ?? "", intent: a.intent ?? "", priority: "—", service: a.service ?? "", status: a.status, date: a.date, country: "Global EN", drafted: true, live: isPublic(a), approved: a.review?.humanApproved ?? false, inbound: audit[a.slug]?.inboundFromArticles ?? 0, links: audit[a.slug]?.internalLinks ?? 0 });
  return (
    <main className="container-x pb-20 pt-28">
      <h1 className="font-display text-3xl font-bold">Content calendar</h1>
      <p className="mt-2 max-w-3xl text-sm text-muted">
        120-article roadmap from <code>seo/content/article-briefs.csv</code> merged with drafted articles. Only articles with status <b>Published</b> and human approval are public.
        Regenerate the plan with <code>python3 seo/scripts/build_plan.py</code>.
      </p>
      <ContentCalendar rows={rows} />
    </main>
  );
}
