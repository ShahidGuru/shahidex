import type { Metadata } from "next";
import { site } from "@/config/site";
import { LegalPage } from "@/components/inner/legal";
import { CookieSettingsButton } from "@/components/inner/cookie-settings-button";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Cookie Policy", description: `How ${site.name} uses cookies and similar technologies, which analytics are cookieless, and how to change your cookie preferences.`, path: "/cookie-policy" });

export default function CookiePage() {
  return (
    <LegalPage title="Cookie Policy" path="/cookie-policy" updated="November 2026">
      <h2>Essential storage</h2>
      <p>We store your cookie choice and your current chat session in your browser (session storage is cleared when you close the tab). These are needed for the site to work.</p>
      <h2>Cookieless statistics</h2>
      <p>We use Vercel Web Analytics to count page views. It sets no cookies and collects no personal data, so it runs without a consent choice.</p>
      <h2>Optional analytics</h2>
      <p>If you accept, we load Google Analytics 4 and Microsoft Clarity to understand how the site is used. They are not loaded unless you accept.</p>
      <h2>Embedded scheduling</h2>
      <p>If online booking is enabled, the scheduling provider (e.g. Calendly) may set its own cookies when you use the booking widget.</p>
      <h2>Your choice</h2>
      <p>You can change your preference at any time.</p>
      <CookieSettingsButton />
    </LegalPage>
  );
}
