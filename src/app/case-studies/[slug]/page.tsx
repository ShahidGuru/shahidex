import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Quote } from "lucide-react";
import { CheckList, PageHero, Section } from "@/components/inner/page-parts";
import { FinalCta } from "@/components/home/sections-b";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl, breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { clientCaseStudies, getClientCaseStudy } from "@/content/client-case-studies";
import { site } from "@/config/site";

export function generateStaticParams() {
  return clientCaseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getClientCaseStudy((await params).slug);
  if (!c) return {};
  return pageMetadata({ title: c.seoTitle, description: c.metaDescription, path: `/case-studies/${c.slug}` });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getClientCaseStudy((await params).slug);
  if (!c) notFound();
  const path = `/case-studies/${c.slug}`;
  return (
    <>
      <PageHero
        crumbs={[{ name: "Case Studies", path: "/case-studies" }, { name: c.title, path }]}
        eyebrow={`Case study · ${c.category}`}
        icon={c.icon}
        title={c.title}
        text={c.summary}
      />
      <Section>
        <dl className="grid gap-4 rounded-2xl border border-line bg-navy-800/50 p-6 text-sm sm:grid-cols-3">
          <div><dt className="text-xs uppercase tracking-wider text-muted">Client</dt><dd className="mt-1 font-semibold text-ink">{c.client}</dd></div>
          <div><dt className="text-xs uppercase tracking-wider text-muted">Where the work was done</dt><dd className="mt-1 font-semibold text-ink">{c.platform}</dd></div>
          <div><dt className="text-xs uppercase tracking-wider text-muted">When</dt><dd className="mt-1 font-semibold text-ink">{c.period}</dd></div>
        </dl>
      </Section>
      <Section eyebrow="The challenge" title="What the client needed">
        <p className="max-w-3xl leading-relaxed text-ink/85">{c.challenge}</p>
      </Section>
      <Section eyebrow="The build" title="What we built">
        <CheckList items={c.built} />
        <div className="mt-6 flex flex-wrap gap-1.5">
          {c.stack.map((t) => <span key={t} className="rounded-md border border-line bg-navy-900/60 px-2 py-0.5 text-xs text-muted">{t}</span>)}
        </div>
      </Section>
      <Section eyebrow="The outcome" title="Result">
        <CheckList items={c.outcome} cols={1} />
        {c.quote && (
          <figure className="mt-8 max-w-3xl rounded-2xl border border-sky/25 bg-gradient-to-br from-electric/10 to-navy-800/60 p-6">
            <Quote className="size-7 text-sky/60" aria-hidden />
            <blockquote className="mt-3 text-lg leading-relaxed text-ink">&ldquo;{c.quote.text}&rdquo;</blockquote>
            <figcaption className="mt-3 text-sm text-muted"><span className="font-semibold text-ink">{c.quote.by}</span> · {c.quote.source}</figcaption>
          </figure>
        )}
        <p className="mt-6 text-xs text-muted">Published with the client&apos;s permission. We only state results the client or the platform record confirms.</p>
      </Section>
      <Section eyebrow="Related" title="Need something similar?">
        <div className="flex flex-wrap gap-3">
          {c.related.map((r) => (
            <Link key={r.href} href={r.href} className="rounded-full border border-sky/40 px-4 py-2 text-sm font-semibold text-sky hover:bg-sky/10">{r.label} →</Link>
          ))}
          <Link href="/case-studies" className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-muted hover:text-ink">All case studies</Link>
        </div>
      </Section>
      <FinalCta />
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Case Studies", path: "/case-studies" }, { name: c.title, path }]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: c.title,
            description: c.metaDescription,
            url: absoluteUrl(path),
            author: { "@type": "Person", name: site.founder.name },
            publisher: { "@id": absoluteUrl("/#organization") },
            about: c.category,
          },
        ]}
      />
    </>
  );
}
