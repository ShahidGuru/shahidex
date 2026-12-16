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
    name: "AI lead intake: validate, dedupe, qualify and reply",
    apps: "Webhook · OpenAI · Gmail · Google Sheets · Slack",
    what: "Answers every new web-form lead in under a minute with a personal AI reply, but only after checking the lead: invalid emails are rejected, returning leads never get a second automated email, spam and vendor pitches are filtered out, and high-value leads trigger a priority alert.",
    steps: [
      "Your form (Webflow, WordPress, Typeform, Tally, Jotform) posts the lead to the webhook; fields are normalised and invalid emails get a 422 response.",
      "The email is looked up in your Google Sheet. Returning leads are updated and flagged in Slack for a personal reply instead of another automated email.",
      "OpenAI qualifies new leads: spam flag, intent, service, urgency, a 0–100 score, missing details and a reply draft that asks for what's missing.",
      "If OpenAI fails, a safe fallback reply is sent so no lead is left waiting.",
      "Spam is logged only. Real leads get the Gmail reply, a sheet row with status and score, and a Slack alert marked priority above your score threshold.",
    ],
    setup: "Create a Leads tab with the headers listed in the workflow note, fill in the Config node (business, booking link, sender, Slack channel, hot-score threshold), add OpenAI, Gmail, Sheets and Slack credentials and point your form at the webhook.",
  },
  {
    file: "missed-call-text-back-twilio.json",
    name: "Missed-call text-back with Twilio (two-way)",
    apps: "Twilio · Google Sheets · Slack",
    what: "Texts every missed caller within seconds, with different wording inside and outside business hours, never texts the same caller twice in 24 hours or anyone who replied STOP, and forwards the caller's text replies straight to your team.",
    steps: [
      "Calls ring your real phone through a TwiML <Dial>; when the dial ends Twilio posts the result to n8n.",
      "No-answer, busy, failed or canceled calls hear a short apology. Answered calls hang up cleanly.",
      "The caller is looked up in your sheet. Callers texted in the last 24 hours or opted out get no new text; the repeat call is logged and flagged in Slack.",
      "Everyone else gets the in-hours or after-hours text, and their row is updated.",
      "When the caller texts back, the reply goes to Slack and the sheet. STOP, UNSUBSCRIBE or CANCEL marks them opted out.",
    ],
    setup: "Create a Callers tab, fill in the Config node (business, booking link, opening hours, time zone, both SMS texts, Slack channel), add Twilio, Sheets and Slack credentials and point your Twilio number's call and message webhooks at the two n8n URLs. In the US and Canada, SMS from local numbers needs A2P 10DLC registration.",
  },
  {
    file: "ai-email-triage-gmail.json",
    name: "AI email triage for Gmail",
    apps: "Gmail · OpenAI · Google Sheets · Slack",
    what: "Sorts your shared inbox: bulk mail is filtered without an AI call, everything else is classified and labelled, VIP and urgent mail goes to Slack, reply drafts wait in Gmail for a person to review, and every decision is logged so you can check accuracy. Nothing is sent automatically.",
    steps: [
      "The Gmail Trigger checks for new unread mail every minute and skips promotions and social.",
      "Emails with a List-Unsubscribe header or a no-reply sender are labelled Other without spending an OpenAI call.",
      "OpenAI returns category, urgency, a summary and a reply draft. VIP senders from your list are always treated as urgent.",
      "If OpenAI fails, the email is labelled Needs review and flagged in Slack.",
      "Labels are added, urgent mail goes to Slack, drafts are saved in the thread and each decision is written to a Triage log sheet.",
    ],
    setup: "Create seven Gmail labels, paste their IDs, your VIP list and business context into the Config node, create a Triage log tab, then add Gmail, OpenAI, Sheets and Slack credentials. Email bodies are trimmed to 4,000 characters before they reach OpenAI.",
  },
];

const faqs = [
  { q: "How do I import an n8n template?", a: "Download the JSON file, open n8n, choose Workflows → Import from file (or paste the JSON onto the canvas), then follow the Overview sticky note inside the workflow. Each template has a Config node where you set your own details." },
  { q: "Are these templates free to use commercially?", a: "Yes. Use and change them for your own business or for clients. They contain no credentials; you connect your own OpenAI, Gmail, Twilio, Google Sheets and Slack accounts." },
  { q: "Which n8n version do they need?", a: "They were built and tested on n8n 2.50 (December 2026) and use standard nodes, so they also work on n8n Cloud and recent self-hosted versions. Testing covered import and an end-to-end run of every branch (new, returning, spam, AI failure) with sample data; run each once with your own accounts before going live." },
  { q: "Will the AI send emails without me seeing them?", a: "The lead-intake template sends the first reply to new, non-spam leads automatically, because speed is the point; returning leads never get a second automated email, and the prompt forbids invented prices or promises. The email-triage template never sends anything: it only saves drafts for a person to review." },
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
        <p className="mt-4 text-sm text-muted">
          Also free: the <Link href="/resources/real-estate-lead-tracker" className="font-semibold text-sky hover:underline">real estate lead tracker</Link> for Google Sheets and Excel.
        </p>
      </PageHero>
      <AnswerBlock
        q="What are the best n8n templates for a small service business?"
        a="Start with the three automations that protect revenue: AI lead intake that qualifies and answers every web-form lead, a two-way text-back for every missed call, and AI triage for your shared inbox. Each template below is a free, tested n8n JSON file with duplicate checks, error fallbacks and logging built in, ready to import in a minute and configure in about fifteen."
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
