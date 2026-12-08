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
import { faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";
import { Accordion } from "@/components/ui/accordion";
import { servicePricing, priceLabel } from "@/content/service-pricing";
import type { Solution } from "@/content/types";
import { articlesForSolution } from "@/content/articles";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

/** Search-intent titles (≤49 chars so " | Shahidex" keeps the full title ≤60). */
const SEO_TITLES: Record<string, string> = {
  "appointment-booking-automation": "Appointment Booking Automation with AI",
  "lead-qualification": "AI Lead Qualification: Score & Route Leads",
  "automated-lead-follow-up": "Automated Lead Follow-Up (Email & SMS)",
  "customer-support-automation": "Customer Support Automation with AI",
  "customer-onboarding": "Customer Onboarding Automation Services",
  "sales-pipeline-automation": "Sales Pipeline Automation in Your CRM",
  "document-processing": "AI Document Processing Automation",
  "email-automation": "Email Automation for Small Businesses",
  "crm-data-synchronisation": "CRM Data Sync: Keep Every App Up to Date",
  "invoice-processing": "Invoice Processing Automation with AI",
};

function startingPrice(s: Solution) {
  for (const slug of s.services) {
    const pk = servicePricing[slug];
    if (pk?.length) {
      const min = pk.reduce((a, b) => (b.price < a.price ? b : a));
      const svc = services.find((x) => x.slug === slug);
      return { label: priceLabel(min), service: svc?.title ?? slug, delivery: min.delivery };
    }
  }
  return null;
}

const list = (xs: string[]) => xs.map((x) => x.replace(/\.$/, "")).join("; ") + ".";

function solutionFaqs(s: Solution) {
  const lower = s.name.charAt(0).toLowerCase() + s.name.slice(1);
  const price = startingPrice(s);
  const faqs = [
    ...(s.answer ? [s.answer] : []),
    { q: `How does ${lower} work?`, a: `A typical flow: ${list(s.how)} Shahidex configures it around your own tools and rules.` },
    ...(price
      ? [{ q: `How much does ${lower} cost?`, a: `Shahidex projects start from ${price.label} (${price.service}, typical delivery ${price.delivery}). The final price depends on the number of tools, steps and AI features; third-party subscriptions are billed separately. A short discovery call gives you a fixed quote.` }]
      : []),
    { q: `What are the limitations of ${lower}?`, a: list(s.limitations) },
    { q: "When does a human take over?", a: `The automation hands over to your team when: ${list(s.humanHandoff).charAt(0).toLowerCase() + list(s.humanHandoff).slice(1)}` },
    ...(s.faqs ?? []),
  ];
  return faqs;
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const s = getSolution((await params).slug);
  if (!s) return {};
  const price = startingPrice(s);
  const base = `${s.short} How it works, limits and human hand-off.`;
  const description = price && base.length + 22 <= 160 ? `${base} From ${price.label}.` : base;
  return pageMetadata({ title: SEO_TITLES[s.slug] ?? s.name, description, path: `/solutions/${s.slug}` });
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const s = getSolution((await params).slug);
  if (!s) notFound();
  const path = `/solutions/${s.slug}`;
  const faqs = solutionFaqs(s);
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
      <Section eyebrow="FAQ" title={`${s.name} — common questions`}><div className="max-w-3xl"><Accordion items={faqs} /></div></Section>
      <FinalCta />
      <JsonLd data={[serviceSchema({ name: s.name, description: s.short, path }), faqSchema(faqs)]} />
    </>
  );
}
