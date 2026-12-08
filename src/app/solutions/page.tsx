import type { Metadata } from "next";
import { solutions } from "@/content/solutions";
import { AnswerBlock, LinkCards, PageHero, Section } from "@/components/inner/page-parts";
import { Accordion } from "@/components/ui/accordion";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema } from "@/lib/seo";
import { FinalCta } from "@/components/home/sections-b";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Automation Solutions for Small Businesses",
  description: "Automation solutions for lead follow-up, qualification, booking, support, onboarding, sales pipelines, documents, email, CRM sync and invoices.",
  path: "/solutions",
});

const faqs = [
  { q: "Which automation should a small business start with?", a: "Start where leads or hours leak most. For most service businesses that is lead follow-up and appointment booking: every enquiry gets an instant reply and a clear next step. After that, CRM sync and onboarding remove the most manual data entry." },
  { q: "How long does it take to set up an automation solution?", a: "A single workflow usually takes 2–5 days. A complete process such as lead follow-up plus CRM sync takes 1–2 weeks, and multi-system projects with AI steps take 2–4 weeks, including testing and handover." },
  { q: "How much do these automation solutions cost?", a: "Shahidex projects start from $200 for a single workflow and $250 for an AI automation. Complete processes are typically $450–$1,000. Platform subscriptions (n8n, Make, Zapier, CRM, AI usage) are billed separately by the vendor." },
  { q: "Do I need to change my CRM or tools?", a: "Usually not. Solutions are built on the tools you already use — HubSpot, GoHighLevel, Zoho, Salesforce, Pipedrive, Google Workspace or Microsoft 365 — connected with n8n, Make, Zapier or Power Automate." },
  { q: "What happens when the automation can't handle something?", a: "Every solution has a defined human hand-off: unclear requests, high-value leads, complaints and exceptions are routed to a named person with the full context, instead of the automation guessing." },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Solutions", path: "/solutions" }]}
        eyebrow="Solutions"
        icon="calendar"
        title={<>Proven building blocks, <span className="text-gradient">tailored to you</span></>}
        text="Each solution explains how it works, what it can't do, and exactly when a human steps in."
      />
      <AnswerBlock q="What are business automation solutions?" a="Business automation solutions are ready-made patterns — lead follow-up, qualification, booking, support, onboarding, pipeline management, document and invoice processing, email and CRM sync — that Shahidex configures around your own tools, rules and team so repetitive work runs automatically with a clear human hand-off." />
      <Section>
        <LinkCards items={solutions.map((s) => ({ href: `/solutions/${s.slug}`, title: s.name, text: s.short, icon: s.icon }))} />
      </Section>
      <Section eyebrow="FAQ" title="Automation solutions — common questions"><div className="max-w-3xl"><Accordion items={faqs} /></div></Section>
      <FinalCta />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
