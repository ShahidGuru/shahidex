import type { Metadata } from "next";
import { services } from "@/content/services";
import { integrations } from "@/content/integrations";
import { LinkCards, PageHero, Section } from "@/components/inner/page-parts";
import { FinalCta } from "@/components/home/sections-b";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI Automation, Chatbot & CRM Services",
  description: "AI automation, chatbots, AI receptionists, AI agents, CRM automation, website development, SEO and Shopify store development for small and medium businesses.",
  path: "/services",
});

const pillars = [
  { id: "automation", title: "AI Business Automation" },
  { id: "chatbots", title: "AI Chatbots & Agents" },
  { id: "crm", title: "CRM & Sales Automation" },
  { id: "software", title: "Software setup: forms, e-signature, project tools, scheduling and spreadsheets" },
  { id: "education", title: "Education: tutors, schools, course creators and students" },
  { id: "web", title: "Other services: websites, SEO and Shopify" },
] as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        eyebrow="Services"
        icon="bot"
        title={<>Services built around <span className="text-gradient">how you actually work</span></>}
        text={`AI automation, chatbots and CRM work, setup of the software your team uses, and education services. ${services.length} services in all, and every engagement starts with understanding your process, not selling you a tool.`}
      />
      {pillars.map((p) => (
        <section key={p.id} id={p.id} className="scroll-mt-24"><Section eyebrow={p.id === "web" ? "Other services" : p.id === "software" ? "Software setup" : p.id === "education" ? "Education" : "Core service"} title={p.title}>
          <LinkCards items={services.filter((s) => s.pillar === p.id).map((s) => ({ href: `/services/${s.slug}`, title: s.title, text: s.short, icon: s.icon }))} />
        </Section></section>
      ))}
      <Section eyebrow="Platforms" title="Platforms we implement">
        <LinkCards items={integrations.map((x) => ({ href: `/integrations/${x.slug}`, title: x.name, text: x.short, icon: x.icon }))} />
      </Section>
      <FinalCta />
    </>
  );
}
