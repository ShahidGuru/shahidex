import type { Metadata } from "next";
import { integrations } from "@/content/integrations";
import { LinkCards, PageHero, Section } from "@/components/inner/page-parts";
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
      {groups.map((g) => (
        <Section key={g.kind} eyebrow="Platforms" title={g.title}>
          <LinkCards items={integrations.filter((x) => x.kind === g.kind).map((x) => ({ href: `/integrations/${x.slug}`, title: x.name, text: x.short, icon: x.icon }))} />
        </Section>
      ))}
      <FinalCta />
    </>
  );
}
