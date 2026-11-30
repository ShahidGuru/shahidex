import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, XCircle } from "lucide-react";
import { getIntegration, integrations } from "@/content/integrations";
import { services } from "@/content/services";
import { solutions } from "@/content/solutions";
import { publishedArticles } from "@/content/articles";
import { AnswerBlock, CheckList, LinkCards, PageHero, Section, WorkflowDiagram } from "@/components/inner/page-parts";
import { FinalCta } from "@/components/home/sections-b";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { SpotlightCard } from "@/components/ui/motion";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";

export function generateStaticParams() {
  return integrations.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/integrations/[slug]">): Promise<Metadata> {
  const x = getIntegration((await params).slug);
  if (!x) return {};
  return pageMetadata({ title: x.seoTitle, description: x.metaDescription, path: `/integrations/${x.slug}` });
}

export default async function IntegrationPage({ params }: PageProps<"/integrations/[slug]">) {
  const x = getIntegration((await params).slug);
  if (!x) notFound();
  const path = `/integrations/${x.slug}`;
  const label = x.kind === "crm" ? `${x.name} Automation Services` : `${x.name} Services`;
  const posts = publishedArticles().filter((p) => p.title.toLowerCase().includes(x.name.toLowerCase().split(" ").pop()!)).slice(0, 3);
  return (
    <>
      <PageHero crumbs={[{ name: "Integrations", path: "/integrations" }, { name: x.name, path }]} eyebrow="Integration" icon={x.icon} title={label} text={x.short}>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/book-a-call" size="lg" arrow>Discuss Your Automation Project</ButtonLink>
          <ButtonLink href={x.officialUrl} size="lg" variant="secondary">Official {x.name} site</ButtonLink>
        </div>
      </PageHero>
      <AnswerBlock q={x.answer.q} a={x.answer.a} />
      <Section eyebrow="Fit" title={`When ${x.name} is — and isn't — the right choice`}>
        <div className="grid gap-5 md:grid-cols-2">
          <SpotlightCard tilt={false} className="h-full p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky">Good fit</p>
            <ul className="mt-4 space-y-3">{x.goodFit.map((g) => <li key={g} className="flex gap-2.5 text-sm text-ink/85"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-sky" />{g}</li>)}</ul>
          </SpotlightCard>
          <SpotlightCard tilt={false} className="h-full p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">Consider alternatives if</p>
            <ul className="mt-4 space-y-3">{x.notFit.map((g) => <li key={g} className="flex gap-2.5 text-sm text-ink/85"><XCircle className="mt-0.5 size-4 shrink-0 text-amber-300" />{g}</li>)}</ul>
          </SpotlightCard>
        </div>
      </Section>
      <Section eyebrow="What we build" title={`Our ${x.name} services`}><CheckList items={x.build} /></Section>
      <Section eyebrow="Example" title="How it works in practice">
        <div className="grid gap-5 lg:grid-cols-2">{x.workflows.map((w) => <WorkflowDiagram key={w.title} workflow={w} />)}</div>
      </Section>
      <Section eyebrow="Related" title="Related services and solutions">
        <LinkCards
          items={[
            ...services.filter((s) => x.services.includes(s.slug)).map((s) => ({ href: `/services/${s.slug}`, title: s.title, text: s.short, icon: s.icon })),
            ...solutions.filter((s) => x.solutions.includes(s.slug)).map((s) => ({ href: `/solutions/${s.slug}`, title: s.name, text: s.short, icon: s.icon })),
          ]}
        />
      </Section>
      {posts.length > 0 && (
        <Section eyebrow="Further reading" title="Related articles">
          <LinkCards items={posts.map((p) => ({ href: `/blog/${p.slug}`, title: p.title, text: p.excerpt, icon: p.icon }))} />
        </Section>
      )}
      <Section eyebrow="FAQ" title={`${x.name} — common questions`}><div className="max-w-3xl"><Accordion items={x.faqs} /></div></Section>
      <p className="container-x pb-10 text-xs text-muted">{x.name} is a trademark of its respective owner. Shahidex is an independent agency and is not affiliated with, endorsed by or a certified partner of {x.name}{x.partnerStatus ? "" : ""}.</p>
      <FinalCta />
      <JsonLd data={[serviceSchema({ name: label, description: x.metaDescription, path }), faqSchema(x.faqs)]} />
    </>
  );
}
