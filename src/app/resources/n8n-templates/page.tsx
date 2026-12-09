import type { Metadata } from "next";
import Link from "next/link";
import { Download, FileJson } from "lucide-react";
import { AnswerBlock, CheckList, PageHero, Section } from "@/components/inner/page-parts";
import { Accordion } from "@/components/ui/accordion";
import { JsonLd } from "@/components/seo/json-ld";
import { FinalCta } from "@/components/home/sections-b";
import { absoluteUrl, faqSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Free n8n Templates: Lead Reply, Missed Calls, Email Triage",
  description: "Download 3 free, tested n8n workflow templates: instant AI lead reply, Twilio missed-call text-back and AI Gmail triage. Import the JSON and set up in minutes.",
  path: "/resources/n8n-templates",
});

const BASE = "/templates/n8n";

const templates = [
  {
    file: "instant-ai-lead-reply.json",
    name: "Instant AI reply to new website leads",
    apps: "Webhook · OpenAI · Gmail · Google Sheets · Slack",
    what: "Answers every web-form lead in under a minute with a short, personal email written by AI, then logs the lead in Google Sheets and pings your team in Slack.",
    steps: [
      "Your form (Webflow, WordPress, Typeform, Tally, Jotform) posts the lead to the webhook.",
      "Fields are normalised and the email address is checked; invalid ones get a 422 response.",
      "The form gets an instant 200 response so the visitor is never kept waiting.",
      "OpenAI drafts a reply under 120 words that answers the enquiry and offers your booking link. The prompt forbids invented prices or promises.",
      "Gmail sends it, the lead is added to Google Sheets and Slack is notified.",
    ],
    setup: "Fill in the Config node (business name, what you do, booking link, sender name, Slack channel), add OpenAI, Gmail, Sheets and Slack credentials, paste your sheet URL and point your form at the webhook.",
  },
  {
    file: "missed-call-text-back-twilio.json",
    name: "Missed-call text-back with Twilio",
    apps: "Twilio · Google Sheets · Slack",
    what: "When nobody answers, the caller hears a short apology and receives an SMS with your booking link within seconds. Every missed call is logged and your team is alerted to call back.",
    steps: [
      "Calls to your Twilio number are forwarded to your real phone with a <Dial> (the TwiML is in the setup note).",
      "When the dial ends, Twilio posts the result to the n8n webhook.",
      "No-answer, busy, failed or canceled calls trigger the spoken message and the text-back. Answered calls hang up cleanly.",
      "The call is written to Google Sheets and posted to Slack.",
    ],
    setup: "Fill in the Config node (business name, SMS text, booking link, Slack channel), add Twilio, Sheets and Slack credentials and set the TwiML Bin as your number's incoming-call handler. In the US and Canada, texting from a local number needs A2P 10DLC registration.",
  },
  {
    file: "ai-email-triage-gmail.json",
    name: "AI email triage for Gmail",
    apps: "Gmail · OpenAI · Slack",
    what: "Classifies each new email (sales lead, support, billing, partnership, spam, other), adds the matching Gmail label, alerts Slack about urgent mail and saves a reply draft for a person to review. Nothing is sent automatically.",
    steps: [
      "The Gmail Trigger checks for new unread mail every minute and skips promotions and social.",
      "OpenAI returns category, urgency, a one-line summary and a suggested reply as JSON.",
      "The matching Gmail label is added.",
      "High-urgency mail goes to Slack; mail that needs an answer gets a draft in the same thread. Spam never gets a draft.",
    ],
    setup: "Create six Gmail labels, paste their IDs and your business context into the Config node, then add Gmail, OpenAI and Slack credentials. Email bodies are trimmed to 4,000 characters before they reach OpenAI.",
  },
];

const faqs = [
  { q: "How do I import an n8n template?", a: "Download the JSON file, open n8n, choose Workflows → Import from file (or paste the JSON onto the canvas), then follow the Overview sticky note inside the workflow. Each template has a Config node where you set your own details." },
  { q: "Are these templates free to use commercially?", a: "Yes. Use and change them for your own business or for clients. They contain no credentials; you connect your own OpenAI, Gmail, Twilio, Google Sheets and Slack accounts." },
  { q: "Which n8n version do they need?", a: "They were built and tested on n8n 2.50 (December 2026) and use standard nodes, so they also work on n8n Cloud and recent self-hosted versions. Testing covered import and an end-to-end run with sample data; run each once with your own accounts before going live." },
  { q: "Will the AI send emails without me seeing them?", a: "The lead-reply template sends the first reply automatically, because speed is the point; its prompt keeps replies short and forbids invented prices or promises. The email-triage template never sends anything: it only saves drafts for a person to review." },
  { q: "Can Shahidex set these up or customise them for me?", a: "Yes. Shahidex can install them in your n8n, connect your CRM instead of Google Sheets, add WhatsApp or SMS, and test with your real data. Book a call to talk it through." },
];

export default function N8nTemplatesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Knowledge Centre", path: "/resources" }, { name: "Free n8n templates", path: "/resources/n8n-templates" }]}
        eyebrow="Free n8n templates"
        icon="process"
        title={<>Three n8n workflows that <span className="text-gradient">stop leads slipping away</span></>}
        text="Tested, ready-to-import templates for the automations small service businesses ask us for most. No credentials inside, a setup note in every workflow, free to use."
      >
        <a href={`${BASE}/shahidex-n8n-templates.zip`} download className="mt-8 inline-flex items-center gap-2 rounded-full bg-electric px-6 py-3 font-semibold text-white transition hover:bg-electric/90">
          <Download className="size-4" /> Download all three (.zip)
        </a>
      </PageHero>
      <AnswerBlock
        q="What are the best n8n templates for a small service business?"
        a="Start with the three automations that protect revenue: an instant AI reply to every web-form lead, a text-back to every missed call, and AI triage for your shared inbox. Each template below is a free n8n JSON file you can import in a minute and configure in about ten."
      />

      {templates.map((t, i) => (
        <Section key={t.file} eyebrow={`Template ${i + 1} · ${t.apps}`} title={t.name}>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="max-w-2xl leading-relaxed text-ink/85">{t.what}</p>
              <h3 className="mt-6 font-semibold text-ink">How it works</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink/85">
                {t.steps.map((s) => <li key={s}>{s}</li>)}
              </ol>
            </div>
            <div className="rounded-2xl border border-line bg-navy-800/50 p-6">
              <h3 className="font-semibold text-ink">Setup</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">{t.setup}</p>
              <a href={`${BASE}/${t.file}`} download className="mt-5 inline-flex items-center gap-2 rounded-full border border-sky/50 px-5 py-2.5 text-sm font-semibold text-sky transition hover:bg-sky/10">
                <FileJson className="size-4" /> Download {t.file}
              </a>
            </div>
          </div>
        </Section>
      ))}

      <Section eyebrow="Before you go live" title="A short checklist">
        <CheckList items={[
          "Run each workflow once with your own accounts and a test lead, call or email.",
          "Read the AI prompt and change the tone, language and rules to match your business.",
          "Turn on n8n error notifications so a failed run never goes unnoticed.",
          "Check consent rules for SMS and email in your country before messaging leads.",
          "Keep the Google Sheet or CRM as your record, so every lead is traceable.",
          "Review a sample of AI replies and triage labels in the first week.",
        ]} />
        <p className="mt-6 max-w-3xl text-sm text-muted">
          Want more ideas first? See our <Link href="/resources/workflow-examples" className="text-sky hover:underline">automation workflow examples</Link>, estimate payback with the <Link href="/resources/automation-roi-calculator" className="text-sky hover:underline">ROI calculator</Link>, or read <Link href="/integrations/n8n" className="text-sky hover:underline">how we build on n8n</Link>.
        </p>
      </Section>

      <Section eyebrow="FAQ" title="n8n templates: common questions"><div className="max-w-3xl"><Accordion items={faqs} /></div></Section>
      <FinalCta />
      <JsonLd data={[
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Free n8n workflow templates by Shahidex",
          url: absoluteUrl("/resources/n8n-templates"),
          itemListElement: templates.map((t, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "SoftwareSourceCode",
              name: t.name,
              description: t.what,
              programmingLanguage: "n8n workflow JSON",
              runtimePlatform: "n8n",
              codeSampleType: "template",
              license: "Free to use",
              url: absoluteUrl(`${BASE}/${t.file}`),
              author: { "@id": absoluteUrl("/#organization") },
            },
          })),
        },
        faqSchema(faqs),
      ]} />
    </>
  );
}
