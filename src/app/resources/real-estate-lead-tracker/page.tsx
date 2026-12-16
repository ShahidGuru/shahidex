import type { Metadata } from "next";
import Link from "next/link";
import { AnswerBlock, CheckList, PageHero, Section } from "@/components/inner/page-parts";
import { GatedDownload } from "@/components/forms/gated-download";
import { Accordion } from "@/components/ui/accordion";
import { FinalCta } from "@/components/home/sections-b";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl, breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Free Real Estate Lead Tracker (Google Sheets & Excel)",
  description: "A free real estate lead and deal tracker for Google Sheets and Excel: follow-up reminders, leads by source and agent, close rates and commission. Download it free.",
  path: "/resources/real-estate-lead-tracker",
});

const path = "/resources/real-estate-lead-tracker";
const file = "/templates/real-estate/real-estate-lead-tracker.xlsx";

const faqs = [
  { q: "Does it work in Google Sheets?", a: "Yes. Upload the file to Google Drive and open it with Google Sheets. The formulas, dropdowns and colour rules carry over." },
  { q: "Is it really free?", a: "Yes. Enter your email to download it. You'll also get occasional automation tips, and you can unsubscribe any time." },
  { q: "Can I change the stages, sources and agents?", a: "Yes. Edit the Lists tab and the dropdowns on the Leads and Deals tabs update by themselves." },
  { q: "Is this a replacement for Follow Up Boss?", a: "No. It suits solo agents and small teams who track leads in a spreadsheet today. A CRM such as Follow Up Boss adds automatic lead routing, texting, email and follow-up plans. If you outgrow the sheet, we can set that up for you." },
];

export default function LeadTrackerPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Resources", path: "/resources" }, { name: "Real estate lead tracker", path }]}
        eyebrow="Free template"
        icon="home"
        title={<>Free real estate <span className="text-gradient">lead and deal tracker</span></>}
        text="One spreadsheet for every lead, follow-up and deal. Works in Google Sheets and Excel."
      >
        <div className="max-w-xl">
          <GatedDownload file={file} fileName="real-estate-lead-tracker.xlsx" source="lead-tracker" />
        </div>
      </PageHero>
      <AnswerBlock
        q="What is in the free real estate lead tracker?"
        a="A Google Sheets and Excel workbook with a Leads tab that flags overdue and due-today follow-ups, a Deals tab that works out gross and team commission, and a Dashboard that shows leads by source, stage and agent, close rates and open commission. Dropdowns keep sources, stages and agents consistent."
      />
      <Section eyebrow="Inside the workbook" title="What you get">
        <CheckList
          items={[
            "Leads tab with source, lead type, agent, stage, timeframe and price range dropdowns",
            "Follow-up status that turns red when a follow-up is overdue and amber when it is due today",
            "Days since last contact, so cold leads stand out",
            "Deals tab that works out gross commission and the team's share from price, rate and split",
            "Dashboard with leads by source, stage and agent, close rate by source and open commission",
            "Lists tab to rename agents, sources and stages to match your team",
          ]}
        />
      </Section>
      <Section eyebrow="Setup" title="Set it up in five minutes">
        <ol className="max-w-3xl list-decimal space-y-2 pl-5 text-ink/85">
          <li>Download the file and open it in Excel, or upload it to Google Drive and open it with Google Sheets.</li>
          <li>On the Lists tab, replace Agent 1, Agent 2 and Agent 3 with your agents&apos; names.</li>
          <li>Clear the example row on the Leads and Deals tabs, then add your leads.</li>
          <li>After each conversation, update Last contact and set the Next follow-up date.</li>
          <li>Check the Dashboard each morning for overdue follow-ups.</li>
        </ol>
      </Section>
      <Section eyebrow="When you outgrow it" title="Want follow-up to run itself?">
        <p className="max-w-3xl leading-relaxed text-ink/85">
          A spreadsheet only reminds you. In Follow Up Boss, new leads can be routed to the right agent, follow-up can start automatically and leads nobody contacts can be reassigned.{" "}
          <Link href="/services/follow-up-boss-automation" className="font-semibold text-sky hover:underline">See our Follow Up Boss setup service</Link>.
        </p>
      </Section>
      <Section eyebrow="FAQ" title="Questions">
        <Accordion items={faqs} />
      </Section>
      <FinalCta />
      <JsonLd data={[breadcrumbSchema([{ name: "Resources", path: "/resources" }, { name: "Real estate lead tracker", path }]), faqSchema(faqs), { "@context": "https://schema.org", "@type": "DigitalDocument", name: "Real Estate Lead & Deal Tracker", url: absoluteUrl(path), encodingFormat: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", isAccessibleForFree: true, publisher: { "@id": absoluteUrl("/#organization") } }]} />
    </>
  );
}
