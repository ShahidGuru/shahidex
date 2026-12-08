import type { Metadata } from "next";
import { integrations } from "@/content/integrations";
import { AnswerBlock, LinkCards, PageHero, Section } from "@/components/inner/page-parts";
import { Accordion } from "@/components/ui/accordion";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema } from "@/lib/seo";
import { FinalCta } from "@/components/home/sections-b";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Automation & CRM Platforms We Implement",
  description: "n8n, Zapier, Make, Power Automate, OpenAI, HubSpot, GoHighLevel, Zoho CRM, Salesforce and Pipedrive — implemented independently by Shahidex.",
  path: "/integrations",
});

const groups = [
  { kind: "automation", title: "Workflow automation platforms" },
  { kind: "ai", title: "AI models" },
  { kind: "crm", title: "CRM platforms" },
] as const;

const faqs = [
  { q: "Which is better for small businesses: n8n, Make or Zapier?", a: "Zapier is the fastest to set up and easiest for non-technical teams. Make is cheaper for multi-step scenarios with branching. n8n is best for high volume, custom code and self-hosting with full data control. Shahidex recommends one based on your volume, budget and who will maintain it." },
  { q: "Can you connect my CRM to the other apps I use?", a: "Yes. Shahidex connects HubSpot, GoHighLevel, Zoho CRM, Salesforce and Pipedrive to forms, email, calendars, accounting, messaging and AI tools using native integrations, webhooks or APIs, with error alerts and logging." },
  { q: "Do you use Power Automate for Microsoft 365 businesses?", a: "Yes. For companies on Microsoft 365, Power Automate is often the best choice because it is already licensed and works with Outlook, Teams, SharePoint and Excel. Premium connectors may need extra licences." },
  { q: "Is Shahidex an official partner of these platforms?", a: "No. Shahidex is an independent agency. We recommend platforms on fit, not commission, and we build in accounts you own, so you keep full control." },
];

export default function IntegrationsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Integrations", path: "/integrations" }]}
        eyebrow="Integrations"
        icon="plug"
        title={<>The platforms we <span className="text-gradient">build on</span></>}
        text="We choose the platform that fits your volume, budget and team — and explain the trade-offs. Shahidex is an independent agency, not an official partner of these vendors."
      />
      <AnswerBlock q="Which automation and CRM platforms does Shahidex work with?" a="Shahidex builds on n8n, Zapier, Make and Power Automate for workflows, OpenAI models for AI steps, and HubSpot, GoHighLevel, Zoho CRM, Salesforce and Pipedrive for CRM — choosing the platform that fits your volume, budget and team, in accounts you own." />
      {groups.map((g) => (
        <Section key={g.kind} eyebrow="Platforms" title={g.title}>
          <LinkCards items={integrations.filter((x) => x.kind === g.kind).map((x) => ({ href: `/integrations/${x.slug}`, title: x.name, text: x.short, icon: x.icon }))} />
        </Section>
      ))}
      <Section eyebrow="FAQ" title="Platforms — common questions"><div className="max-w-3xl"><Accordion items={faqs} /></div></Section>
      <FinalCta />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
