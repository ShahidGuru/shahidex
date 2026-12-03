import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AlertTriangle, UserRound } from "lucide-react";
import { getSolution, solutions } from "@/content/solutions";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { AnswerBlock, CheckList, LinkCards, PageHero, Section, WorkflowDiagram } from "@/components/inner/page-parts";
import { FinalCta } from "@/components/home/sections-b";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, SpotlightCard } from "@/components/ui/motion";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata, serviceSchema } from "@/lib/seo";
import { articlesForSolution } from "@/content/articles";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const s = getSolution((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: s.name, description: `${s.short} How it works, its limitations and when a human takes over.`, path: `/solutions/${s.slug}` });
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  const path = `/solutions/${s.slug}`;
  return (
    <>
      <PageHero crumbs={[{ name: "Solutions", path: "/solutions" }, { name: s.name, path }]} eyebrow="Solution" icon={s.icon} title={s.name} text={s.intro}>
        <ButtonLink href="/book-a-call" size="lg" arrow>See if it fits your business</ButtonLink>
      </PageHero>
      {s.answer && <AnswerBlock q={s.answer.q} a={s.answer.a} />}

      <Section eyebrow="How it works" title="Step by step">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <WorkflowDiagram workflow={{ title: `${s.name} flow`, steps: s.how }} />
          <div>
            <h3 className="mb-4 font-semibold text-ink">Capabilities</h3>
            <CheckList items={s.capabilities} cols={1} />
          </div>
        </div>
      </Section>

      <Section eyebrow="Honest limits" title="Limitations and human hand-off">
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <SpotlightCard tilt={false} className="h-full p-6">
              <h3 className="flex items-center gap-2 font-semibold text-ink"><AlertTriangle className="size-4 text-amber-300" /> Limitations</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">{s.limitations.map((l) => <li key={l} className="flex gap-2"><span className="text-amber-300">•</span>{l}</li>)}</ul>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.1}>
            <SpotlightCard tilt={false} className="h-full p-6">
              <h3 className="flex items-center gap-2 font-semibold text-ink"><UserRound className="size-4 text-sky" /> When a human takes over</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">{s.humanHandoff.map((l) => <li key={l} className="flex gap-2"><span className="text-sky">•</span>{l}</li>)}</ul>
            </SpotlightCard>
          </Reveal>
        </div>
      </Section>

      <Section eyebrow="Services" title="Delivered through">
        <LinkCards items={services.filter((x) => s.services.includes(x.slug)).map((x) => ({ href: `/services/${x.slug}`, title: x.title, text: x.short, icon: x.icon }))} />
      </Section>
      <Section eyebrow="Industries" title="Popular with">
        <LinkCards items={industries.filter((x) => s.industries.includes(x.slug)).map((x) => ({ href: `/industries/${x.slug}`, title: x.name, text: x.short, icon: x.icon }))} />
      </Section>
      {articlesForSolution(s.slug).length > 0 && (
        <Section eyebrow="Guides" title="Related guides">
          <LinkCards items={articlesForSolution(s.slug).map((p) => ({ href: `/blog/${p.slug}`, title: p.title, text: p.excerpt, icon: p.icon }))} />
        </Section>
      )}
      <FinalCta />
      <JsonLd data={serviceSchema({ name: s.name, description: s.short, path })} />
    </>
  );
}
