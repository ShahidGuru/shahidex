import type { Metadata } from "next";
import { homeFaqs } from "@/content/site-content";
import { services } from "@/content/services";
import { PageHero, Section } from "@/components/inner/page-parts";
import { Accordion } from "@/components/ui/accordion";
import { FinalCta } from "@/components/home/sections-b";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI Automation FAQ — Pricing, Timelines & Support",
  description: "Straight answers about AI automation, chatbots, AI receptionists, CRM automation, websites and SEO — pricing, timelines, support, data security and integrations.",
  path: "/faq",
});

export default function FaqPage() {
  const groups = [
    { title: "General", items: homeFaqs },
    ...services.map((s) => ({ title: s.title, items: s.faqs })),
  ];
  return (
    <>
      <PageHero crumbs={[{ name: "FAQ", path: "/faq" }]} eyebrow="FAQ" icon="headset" title={<>Questions, <span className="text-gradient">answered</span></>} text="Can't find what you need? Ask our assistant in the corner, or contact us directly." />
      {groups.map((g) => (
        <Section key={g.title} title={g.title}>
          <div className="max-w-3xl"><Accordion items={g.items} /></div>
        </Section>
      ))}
      <FinalCta />
      <JsonLd data={faqSchema(groups.flatMap((g) => g.items))} />
    </>
  );
}
