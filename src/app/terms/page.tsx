import type { Metadata } from "next";
import { site } from "@/config/site";
import { LegalPage } from "@/components/inner/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Terms and Conditions", description: `Terms and conditions for using the ${site.name} website, ordering AI automation services, payments, intellectual property and liability.`, path: "/terms" });

export default function TermsPage() {
  return (
    <LegalPage title="Terms and Conditions" path="/terms" updated="November 2026">
      <p>By using this website you agree to these terms. Project work is governed by a separate written agreement.</p>
      <h2>Website content</h2>
      <p>Content is provided for general information. Prices shown are illustrative starting points, not quotes or offers. Third-party software, AI usage and hosting fees are separate unless stated in a signed proposal.</p>
      <h2>Chat assistant</h2>
      <p>Our AI assistant provides general information based on approved content and may make mistakes. It does not provide legal, financial or professional advice, and nothing it says forms a contract.</p>
      <h2>No guarantees</h2>
      <p>We do not guarantee specific business results, search rankings or revenue outcomes.</p>
      <h2>Intellectual property</h2>
      <p>The site design, text and branding belong to {site.name}. Third-party product names are trademarks of their owners and are used for identification only.</p>
      <h2>Liability</h2>
      <p>To the extent permitted by law, we are not liable for indirect losses arising from use of this website.</p>
      <h2>Contact</h2>
      <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
    </LegalPage>
  );
}
