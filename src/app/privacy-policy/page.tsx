import type { Metadata } from "next";
import { site } from "@/config/site";
import { LegalPage } from "@/components/inner/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Privacy Policy", description: `How ${site.name} collects, uses, stores and protects personal information from website visitors, enquiries, orders and clients, and your rights.`, path: "/privacy-policy" });

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy-policy" updated="November 2026">
      <p>This policy explains how {site.name} (&quot;we&quot;, &quot;us&quot;) handles personal information when you visit our website, use our chat assistant or contact us.</p>
      <h2>Information we collect</h2>
      <ul>
        <li><strong>Enquiry details</strong> you provide: name, business email, company, website, country, service interest, budget range and project details.</li>
        <li><strong>Chat conversations</strong> with our website assistant. Please don&apos;t share sensitive information in chat.</li>
        <li><strong>Usage data</strong>: anonymous, cookieless page-view statistics through Vercel Web Analytics (no personal data, no cross-site tracking), and further analytics tools only if you accept analytics cookies.</li>
        <li><strong>Consent records</strong>: what you agreed to, when, and the version of the consent text.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry and arrange calls.</li>
        <li>To manage our relationship with you as a prospect or client.</li>
        <li>To send marketing only where you have opted in; you can opt out at any time.</li>
        <li>To improve our website and services.</li>
      </ul>
      <h2>AI processing</h2>
      <p>Our chat assistant sends your messages to an AI provider (currently OpenAI) to generate replies. We limit what is sent, do not use the assistant to make decisions about you, and a person reviews enquiries before acting on them.</p>
      <h2>Service providers</h2>
      <p>We use trusted processors to operate our services, which may include hosting (e.g. Vercel), database (Supabase), AI (OpenAI), workflow automation (n8n), email delivery (e.g. Resend or FormSubmit), messaging (WhatsApp, and CallMeBot for internal order alerts), invoicing and payments (Contra) and scheduling tools. They process data on our instructions. When you choose to send your order on WhatsApp, your message is sent through WhatsApp under its own terms.</p>
      <h2>International transfers</h2>
      <p>Your information may be processed in countries other than your own. Where required, we use appropriate safeguards.</p>
      <h2>Retention</h2>
      <p>We keep enquiry records for as long as needed to respond and manage our relationship, and delete or anonymise them when no longer required.</p>
      <h2>Your rights</h2>
      <p>Depending on where you live — including under UK GDPR, Canada&apos;s PIPEDA, Australia&apos;s Privacy Act and applicable US state laws — you may have rights to access, correct, delete or restrict use of your information, and to withdraw consent. Email <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> to make a request.</p>
      <h2>Contact</h2>
      <p>Questions about this policy: <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.</p>
    </LegalPage>
  );
}
