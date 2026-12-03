import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink, TrendingDown } from "lucide-react";
import { getIndustry, industries } from "@/content/industries";
import { services } from "@/content/services";
import { solutions } from "@/content/solutions";
import { LinkCards, PageHero, Pills, Section, WorkflowDiagram } from "@/components/inner/page-parts";
import { FinalCta } from "@/components/home/sections-b";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { SpotlightCard, Stagger, StaggerItem } from "@/components/ui/motion";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema, pageMetadata } from "@/lib/seo";
import { articlesForIndustry } from "@/content/articles";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const i = getIndustry((await params).slug);
  if (!i) return {};
  return pageMetadata({ title: `AI Automation for ${i.name}`, description: `${i.short} AI automation, chatbots and CRM workflows for ${i.name.toLowerCase()}.`, path: `/industries/${i.slug}` });
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const ind = getIndustry((await params).slug);
  if (!ind) notFound();
  const path = `/industries/${ind.slug}`;
  return (
    <>
      <PageHero crumbs={[{ name: "Industries", path: "/industries" }, { name: ind.name, path }]} eyebrow={ind.name} icon={ind.icon} title={<>AI Automation for <span className="text-gradient">{ind.name}</span></>} text={ind.intro}>
        <ButtonLink href="/book-a-call" size="lg" arrow>Talk to us about your business</ButtonLink>
      </PageHero>

      <Section>
        <a href={ind.insight.url} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-3 rounded-3xl border border-cyan/25 bg-gradient-to-r from-cyan/10 via-electric/10 to-transparent p-6 transition hover:border-cyan/50 md:flex-row md:items-center md:p-8">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-cyan/15 text-cyan"><TrendingDown className="size-7" /></span>
          <span>
            <span className="block text-lg font-semibold leading-snug text-ink md:text-xl">{ind.insight.stat}</span>
            <span className="mt-2 inline-flex items-center gap-1 text-xs text-muted group-hover:text-sky">Source: {ind.insight.source} <ExternalLink className="size-3" /></span>
          </span>
        </a>
      </Section>

      <Section eyebrow="Challenges" title={`Common problems in ${ind.name.toLowerCase()}`}>
        <Stagger className="grid gap-4 md:grid-cols-3">
          {ind.problems.map((p, i) => (
            <StaggerItem key={p.title}>
              <SpotlightCard className="h-full p-6">
                <span className="font-display text-sm font-bold text-sky">0{i + 1}</span>
                <h3 className="mt-2 font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section eyebrow="Workflows" title="Workflows that fit">
        <div className="grid gap-5 lg:grid-cols-2">{ind.workflows.map((w) => <WorkflowDiagram key={w.title} workflow={w} />)}</div>
      </Section>

      <Section eyebrow="Solutions" title="Recommended solutions">
        <LinkCards items={solutions.filter((s) => ind.solutions.includes(s.slug)).map((s) => ({ href: `/solutions/${s.slug}`, title: s.name, text: s.short, icon: s.icon }))} />
      </Section>

      <Section eyebrow="Services" title="Relevant services">
        <LinkCards items={services.filter((s) => ind.services.includes(s.slug)).map((s) => ({ href: `/services/${s.slug}`, title: s.title, text: s.short, icon: s.icon }))} />
      </Section>

      {articlesForIndustry(ind.slug).length > 0 && (
        <Section eyebrow="Guides" title="Guides for your industry">
          <LinkCards items={articlesForIndustry(ind.slug).map((p) => ({ href: `/blog/${p.slug}`, title: p.title, text: p.excerpt, icon: p.icon }))} />
        </Section>
      )}

      <Section eyebrow="Integrations" title="Typical integrations">
        <Pills items={ind.integrations} />
        <p className="mt-4 text-xs text-muted">Availability depends on each vendor&apos;s API and your plan. We confirm before proposing a workflow.</p>
      </Section>

      <Section eyebrow="FAQ" title="Questions we hear often">
        <div className="max-w-3xl"><Accordion items={ind.faqs} /></div>
      </Section>

      <FinalCta />
      <JsonLd data={faqSchema(ind.faqs)} />
    </>
  );
}
