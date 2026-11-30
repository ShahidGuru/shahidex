import type { Metadata } from "next";
import { services } from "@/content/services";
import { LinkCards, PageHero, Section } from "@/components/inner/page-parts";
import { FinalCta } from "@/components/home/sections-b";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI Automation, Chatbot & CRM Services",
  description: "Explore our AI business automation, chatbot, AI agent, CRM, GoHighLevel, HubSpot, process automation and AI integration services.",
  path: "/services",
});

const pillars = [
  { id: "automation", title: "AI Business Automation" },
  { id: "chatbots", title: "AI Chatbots & Agents" },
  { id: "crm", title: "CRM & Sales Automation" },
] as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        eyebrow="Services"
        icon="bot"
        title={<>Services built around <span className="text-gradient">how you actually work</span></>}
        text="Three core disciplines, eight focused services. Every engagement starts with understanding your process — not selling you a tool."
      />
      {pillars.map((p) => (
        <Section key={p.id} eyebrow="Pillar" title={p.title}>
          <LinkCards items={services.filter((s) => s.pillar === p.id).map((s) => ({ href: `/services/${s.slug}`, title: s.title, text: s.short, icon: s.icon }))} />
        </Section>
      ))}
      <FinalCta />
    </>
  );
}
