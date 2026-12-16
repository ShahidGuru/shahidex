import type { Metadata } from "next";
import { Compass, Eye, Target, UserRound } from "lucide-react";
import Link from "next/link";
import { services } from "@/content/services";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl } from "@/lib/seo";
import { site } from "@/config/site";
import { integrations, process } from "@/content/site-content";
import { PageHero, Pills, Section } from "@/components/inner/page-parts";
import { Commitments, FinalCta } from "@/components/home/sections-b";
import { Reveal, SpotlightCard, Stagger, StaggerItem } from "@/components/ui/motion";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Shahidex — International AI Automation Agency",
  description: `${site.name} is a remote-first AI automation agency that builds AI chatbots, AI receptionists, CRM and workflow automation for small and medium businesses in the US, UK, Canada, Australia and Europe.`,
  path: "/about",
});

export default function AboutPage() {
  const facts: [string, React.ReactNode][] = [
    ["What is Shahidex?", `An international AI automation and business-systems agency, working remotely with clients. Website: ${site.url.replace(/^https?:\/\//, "")}.`],
    ["What we do", "Design, build and support AI chatbots, AI receptionists, AI agents, CRM and workflow automation, API integrations, websites, SEO and Shopify stores."],
    ["Who we help", "Small and medium-sized businesses — especially service businesses such as home services, dental and med-spa practices, law and accounting firms, real estate, insurance, auto repair, e-commerce and marketing agencies."],
    ["Problems we solve", "Slow lead follow-up, missed calls and enquiries, manual data entry, disconnected apps, inconsistent sales processes, manual booking and growing support workload."],
    ["Where we work", "Remote-first, serving clients worldwide with a focus on the United States, United Kingdom, Canada, Australia, Germany and France. We don't have local offices in those countries."],
    ["Technologies", "n8n, Make, Zapier, Microsoft Power Automate, OpenAI API, HubSpot, GoHighLevel, Zoho CRM, Salesforce, Pipedrive, Google Workspace, Microsoft 365, WhatsApp, calendars and booking tools, APIs and webhooks. We don't claim official partnerships with these vendors."],
    ["How projects work", "Discovery call → process map and fixed-price proposal → build and test → launch with documentation → support and tuning. Fixed packages are listed on the pricing page."],
    ["How to contact us", <>Email <a className="text-sky hover:underline" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>, WhatsApp, or the <Link className="text-sky hover:underline" href="/contact">contact form</Link>. We reply within one working day.</>],
  ];
  const cards = [
    { Icon: Target, title: "Mission", text: "Help growing businesses capture more leads, remove repetitive work and serve customers better — with systems they understand and control." },
    { Icon: Eye, title: "Vision", text: "A world where small teams have the same operational leverage as large ones, without giving up the human touch." },
    { Icon: Compass, title: "Approach", text: "Process first, tools second. We simplify before we automate, keep humans in the loop, and document everything we build." },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow={site.tagline}
        icon="briefcase"
        title={<>About <span className="text-gradient">{site.name}</span></>}
        text={`${site.name} is a remote-first AI automation agency. We design and build AI chatbots, AI receptionists, CRM automation and workflow automation that help small and medium-sized businesses capture more leads, respond faster and spend less time on repetitive admin.`}
      />
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "AboutPage", name: `About ${site.name}`, url: absoluteUrl("/about"), about: { "@id": absoluteUrl("/#organization") }, mainEntity: { "@id": absoluteUrl("/about#founder") } },
        { "@context": "https://schema.org", "@type": "Person", "@id": absoluteUrl("/about#founder"), name: site.founder.name, jobTitle: "Founder", url: absoluteUrl("/about#founder"), worksFor: { "@id": absoluteUrl("/#organization") }, sameAs: site.founder.profiles.map((p) => p.href), knowsAbout: ["AI automation", "CRM automation", "HubSpot", "Jira", "Make.com", "Zapier", "n8n", "Form and document automation"] },
      ]} />

      <Section eyebrow="At a glance" title={`${site.name} in plain facts`}>
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {facts.map(([k, v]) => (
            <div key={k} className="bg-navy-900/90 p-5">
              <dt className="text-xs font-semibold uppercase tracking-wider text-sky">{k}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ink/90">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section>
        <Stagger className="grid gap-5 md:grid-cols-3">
          {cards.map(({ Icon, title, text }) => (
            <StaggerItem key={title}>
              <SpotlightCard className="h-full p-7">
                <Icon className="size-7 text-sky" />
                <h2 className="mt-4 text-xl font-semibold">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section eyebrow="How we work" title="Our approach in four steps">
        <ol className="grid gap-4 md:grid-cols-4">
          {process.map((p, i) => (
            <Reveal key={p.title} as="li" delay={i * 0.08} className="rounded-2xl border border-line bg-navy-800/50 p-5">
              <span className="font-display text-3xl font-bold text-gradient">0{i + 1}</span>
              <h3 className="mt-2 font-semibold">{p.title}</h3>
              <p className="mt-1 text-sm text-muted">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Founder" title="Who's behind Shahidex">
        <Reveal>
          <div id="founder" className="flex flex-col items-start gap-5 rounded-2xl border border-line bg-navy-800/50 p-7 md:flex-row md:items-center">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-electric/15 text-sky"><UserRound className="size-7" /></span>
            <div className="text-sm leading-relaxed text-muted">
              <p><span className="font-semibold text-ink">{site.founder.name}</span> — {site.founder.role} of {site.name}. Shahid works on AI automation and business systems, including Make.com and Zapier workflows, CRM and lead automation, forms and document automation, and websites. He personally reviews new articles before they are published.</p>
              <p className="mt-2 flex flex-wrap gap-3">
                {site.founder.profiles.map((p) => <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer me" className="font-semibold text-sky hover:underline">{p.label} profile ↗</a>)}
              </p>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section eyebrow="Services" title="What we build">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((sv) => (
            <li key={sv.slug}><Link href={`/services/${sv.slug}`} className="block rounded-xl border border-line bg-navy-800/40 p-4 text-sm transition hover:border-sky/60"><span className="font-semibold text-ink">{sv.title}</span><span className="mt-1 block text-muted">{sv.short}</span></Link></li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Technologies" title="Tools we build with"><Pills items={integrations} /></Section>
      <Commitments />
      <FinalCta />
    </>
  );
}
