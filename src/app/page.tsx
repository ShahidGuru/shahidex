import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { LiveDemo } from "@/components/home/live-demo";
import { AutomateRibbons, FactsBand } from "@/components/home/attract";
import {
  ClientReviews, FaqNewsletter, IndustriesExplorerSection, InsightsRows, PlatformsStrip, ProcessRow, ServicesRow, SuccessStories, TrustCards,
} from "@/components/home/design-sections";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema, pageMetadata } from "@/lib/seo";
import { languageAlternates } from "@/content/i18n";
import { homeFaqs } from "@/content/site-content";
import { site } from "@/config/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: `${site.name} — AI Automation, Chatbots & CRM Solutions`,
    description: site.description,
    path: "/",
    languages: languageAlternates("/", (c) => `/${c}`),
  }),
  title: { absolute: `${site.name} — AI Automation, Chatbots & CRM Solutions` },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <PlatformsStrip />
      <FactsBand />
      <ServicesRow />
      <LiveDemo />
      <IndustriesExplorerSection />
      <AutomateRibbons />
      <ProcessRow />
      <ClientReviews />
      <SuccessStories />
      <TrustCards />
      <InsightsRows />
      <FaqNewsletter />
      <JsonLd data={faqSchema(homeFaqs.slice(0, 4))} />
    </>
  );
}
