import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService, services } from "@/content/services";
import { industries } from "@/content/industries";
import { solutions } from "@/content/solutions";
import { caseStudies, process } from "@/content/site-content";
import { publishedArticles } from "@/content/articles";
import { integrations } from "@/content/integrations";
import { ServicePackages } from "@/components/pricing/service-packages";
import { servicePricing } from "@/content/service-pricing";
import { AnswerBlock, CheckList, LinkCards, PageHero, Pills, Section, WorkflowDiagram } from "@/components/inner/page-parts";
import { FinalCta } from "@/components/home/sections-b";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, SpotlightCard, Stagger, StaggerItem } from "@/components/ui/motion";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";
import { isLocalizedService, languageAlternates } from "@/content/i18n";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: s.seoTitle, description: s.metaDescription, path: `/services/${s.slug}`, languages: isLocalizedService(s.slug) ? languageAlternates(`/services/${s.slug}`, (c) => `/${c}/services/${s.slug}`) : undefined });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const path = `/services/${s.slug}`;
  const pillarCategory = { automation: "AI Business Automation", chatbots: "AI Chatbot Development", crm: "CRM Automation", web: "Websites & SEO", software: "", education: "" }[s.pillar];
  const posts = publishedArticles().filter((p) => p.service === s.slug || (!p.service && p.category === pillarCategory)).slice(0, 6);
  const platformLinks = integrations
    .filter((x) => s.integrations.some((name) => name.toLowerCase().startsWith(x.name.toLowerCase().split(" ")[0].toLowerCase())))
    .map((x) => ({ href: `/integrations/${x.slug}`, title: `${x.name} ${x.kind === "crm" ? "automation" : "services"}`, text: x.short, icon: x.icon }));

  return (
    <>
      <PageHero crumbs={[{ name: "Services", path: "/services" }, { name: s.title, path }]} eyebrow={s.title} title={s.headline} text={s.short} icon={s.icon}>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/book-a-call" size="lg" arrow>Book a Free Discovery Call</ButtonLink>
          <ButtonLink href="#pricing" size="lg" variant="secondary">See packages &amp; pricing</ButtonLink>
        </div>
      </PageHero>

      {s.answer && <AnswerBlock q={s.answer.q} a={s.answer.a} />}

      {s.freeTemplate && (
        <section className="container-x pt-6">
          <Link href={s.freeTemplate.href} className="flex flex-col gap-2 rounded-2xl border border-emerald-300/30 bg-emerald-300/[0.06] p-5 transition hover:border-emerald-300/60 sm:flex-row sm:items-center sm:justify-between">
            <span>
              <span className="block font-semibold text-ink">{s.freeTemplate.title}</span>
              <span className="mt-0.5 block text-sm text-muted">{s.freeTemplate.text}</span>
            </span>
            <span className="shrink-0 text-sm font-semibold text-emerald-200">Get it free →</span>
          </Link>
        </section>
      )}

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <SpotlightCard tilt={false} className="h-full border-danger/20 p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-danger/90">The problem</p>
              <p className="mt-4 leading-relaxed text-muted">{s.problem}</p>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.1}>
            <SpotlightCard tilt={false} className="h-full border-sky/25 p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky">How we solve it</p>
              <p className="mt-4 leading-relaxed text-muted">{s.explanation}</p>
            </SpotlightCard>
          </Reveal>
        </div>
      </Section>

      <Section eyebrow="Features" title="What's included"><CheckList items={s.features} /></Section>

      <Section eyebrow="Benefits" title="What it means for your business">
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.benefits.map((b) => (
            <StaggerItem key={b.title}>
              <SpotlightCard className="h-full p-6">
                <h3 className="font-semibold text-ink">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{b.text}</p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section eyebrow="Workflow examples" title="How it works in practice">
        <div className="grid gap-5 lg:grid-cols-2">{s.workflows.map((w) => <WorkflowDiagram key={w.title} workflow={w} />)}</div>
      </Section>

      {s.fit && (
        <Section eyebrow="Is it right for you?" title={`Who ${s.title.replace(/ Services$/, "")} suits — and what to expect`}>
          <div className="grid gap-5 md:grid-cols-3">
            {([
              ["A good fit if you are…", s.fit.suitableFor, "text-sky"],
              ["What we need to start", s.fit.requirements, "text-cyan"],
              ["Honest limitations", s.fit.limitations, "text-amber-300"],
            ] as const).map(([h, items, tone]) => (
              <div key={h} className="rounded-2xl border border-line bg-navy-800/50 p-6">
                <h3 className={`font-semibold ${tone}`}>{h}</h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                  {items.map((it) => <li key={it} className="flex gap-2"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-current opacity-60" />{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      )}

      {servicePricing[s.slug] && (
        <section id="pricing" className="scroll-mt-24">
          <Section eyebrow="Pricing" title={`${s.title} packages`}>
            <ServicePackages serviceSlug={s.slug} serviceTitle={s.title} />
          </Section>
        </section>
      )}

      <Section eyebrow="Integrations" title="Tools we connect">
        <Pills items={s.integrations} />
        {platformLinks.length > 0 && (
          <div className="mt-8"><LinkCards items={platformLinks} /></div>
        )}
      </Section>

      <Section eyebrow="Implementation" title="Our implementation process">
        <ol className="grid gap-4 md:grid-cols-4">
          {process.map((p, i) => (
            <Reveal key={p.title} as="li" delay={i * 0.08} className="rounded-2xl border border-line bg-navy-800/50 p-5">
              <span className="font-display text-3xl font-bold text-gradient">0{i + 1}</span>
              <h3 className="mt-2 font-semibold text-ink">{p.title}</h3>
              <p className="mt-1 text-sm text-muted">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Industries" title="Suitable for">
        <LinkCards items={industries.filter((i) => s.industries.includes(i.slug)).map((i) => ({ href: `/industries/${i.slug}`, title: i.name, text: i.short, icon: i.icon }))} />
      </Section>

      <Section eyebrow="Solutions" title="Related solutions">
        <LinkCards items={solutions.filter((x) => s.solutions.includes(x.slug)).map((x) => ({ href: `/solutions/${x.slug}`, title: x.name, text: x.short, icon: x.icon }))} />
      </Section>

      <Section eyebrow="Projects" title="Related demonstration projects">
        <LinkCards items={caseStudies.slice(0, 3).map((c) => ({ href: "/case-studies", title: c.title, text: `Demonstration · ${c.industry}`, icon: c.icon }))} />
      </Section>

      <Section eyebrow="FAQ" title={`${s.title} — common questions`}>
        <div className="max-w-3xl"><Accordion items={s.faqs} /></div>
      </Section>

      {posts.length > 0 && (
        <Section eyebrow="Further reading" title="Related articles">
          <LinkCards items={posts.map((p) => ({ href: `/blog/${p.slug}`, title: p.title, text: p.excerpt, icon: p.icon }))} />
        </Section>
      )}

      <FinalCta />
      <JsonLd data={[serviceSchema({ name: s.title, description: s.metaDescription, path, offers: servicePricing[s.slug]?.map((p) => ({ name: p.name, price: p.price, billing: p.billing })) }), faqSchema(s.faqs)]} />
    </>
  );
}
