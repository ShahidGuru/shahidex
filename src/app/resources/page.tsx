import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, FileJson, Workflow, FileSpreadsheet } from "lucide-react";
import { publishedArticles } from "@/content/articles";
import { resourceTopics } from "@/content/resources";
import { PageHero, Section } from "@/components/inner/page-parts";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Knowledge Centre — AI Automation & CRM Guides",
  description: "Shahidex's free guides, workflow examples and tools on AI automation, AI chatbots, AI receptionists, CRM automation, workflow automation and AI agents.",
  path: "/resources",
});

export default function ResourcesPage() {
  const published = new Map(publishedArticles().map((a) => [a.slug, a]));
  const topics = resourceTopics
    .map((t) => ({ ...t, items: t.articles.map((s) => published.get(s)).filter((a): a is NonNullable<typeof a> => Boolean(a)) }))
    .filter((t) => t.items.length > 0);

  return (
    <>
      <PageHero
        crumbs={[{ name: "Knowledge Centre", path: "/resources" }]}
        eyebrow="Knowledge Centre"
        icon="sparkle"
        title={<>Answers to the questions <span className="text-gradient">business owners actually ask</span></>}
        text="Practical guides, original workflow examples and free tools on AI automation, chatbots, AI receptionists and CRM automation — organised by topic and by the problem you're trying to solve."
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Shahidex Knowledge Centre",
          url: absoluteUrl("/resources"),
          about: { "@id": absoluteUrl("/#organization") },
          hasPart: topics.flatMap((t) => t.items.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: absoluteUrl(`/blog/${a.slug}`) }))),
        }}
      />

      <Section eyebrow="Free tools" title="Plan your automation">
        <div className="grid gap-5 md:grid-cols-2">
          <Link href="/resources/workflow-examples" className="group flex gap-4 rounded-2xl border border-line bg-navy-800/50 p-6 transition hover:border-sky/60">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-electric/15 text-sky"><Workflow className="size-6" /></span>
            <span>
              <span className="font-semibold text-ink group-hover:text-sky">Automation workflow examples</span>
              <span className="mt-1 block text-sm text-muted">Six step-by-step workflows — lead handling, booking, onboarding, support and invoices — showing where AI helps and where a person stays in charge.</span>
            </span>
          </Link>
          <Link href="/resources/automation-roi-calculator" className="group flex gap-4 rounded-2xl border border-line bg-navy-800/50 p-6 transition hover:border-sky/60">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-electric/15 text-sky"><Calculator className="size-6" /></span>
            <span>
              <span className="font-semibold text-ink group-hover:text-sky">Automation ROI calculator</span>
              <span className="mt-1 block text-sm text-muted">Estimate hours and costs saved from your own numbers, and how long an automation takes to pay back.</span>
            </span>
          </Link>
          <Link href="/resources/n8n-templates" className="group flex gap-4 rounded-2xl border border-line bg-navy-800/50 p-6 transition hover:border-sky/60">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-electric/15 text-sky"><FileJson className="size-6" /></span>
            <span>
              <span className="font-semibold text-ink group-hover:text-sky">Free n8n templates</span>
              <span className="mt-1 block text-sm text-muted">Download three tested n8n workflows: instant AI lead reply, Twilio missed-call text-back and AI Gmail triage.</span>
            </span>
          </Link>
          <Link href="/resources/real-estate-lead-tracker" className="group flex gap-4 rounded-2xl border border-line bg-navy-800/50 p-6 transition hover:border-sky/60">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-electric/15 text-sky"><FileSpreadsheet className="size-6" /></span>
            <span>
              <span className="font-semibold text-ink group-hover:text-sky">Free real estate lead tracker</span>
              <span className="mt-1 block text-sm text-muted">A Google Sheets and Excel tracker for leads, follow-ups, deals and commission.</span>
            </span>
          </Link>
        </div>
      </Section>

      {topics.map((t) => (
        <Section key={t.id} eyebrow="Topic" title={t.title}>
          <div id={t.id} className="scroll-mt-28 grid gap-6 lg:grid-cols-[1fr_2fr]">
            <div className="rounded-2xl border border-line bg-navy-800/40 p-6">
              <Icon name={t.icon} className="size-7 text-sky" />
              <p className="mt-3 text-sm leading-relaxed text-muted">{t.intro}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-sky">Problems covered</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {t.problems.map((p) => <li key={p} className="rounded-full border border-line px-3 py-1 text-xs text-ink/80">{p}</li>)}
              </ul>
              <Link href={`/services/${t.service.slug}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky hover:underline">
                {t.service.label} <ArrowRight className="size-4" />
              </Link>
            </div>
            <ul className="grid gap-3">
              {t.items.map((a) => (
                <li key={a.slug}>
                  <Link href={`/blog/${a.slug}`} className="group block rounded-xl border border-line bg-navy-900/60 p-4 transition hover:border-sky/60">
                    <span className="font-semibold text-ink group-hover:text-sky">{a.title}</span>
                    <span className="mt-1 block text-sm text-muted">{a.excerpt}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ))}
    </>
  );
}
