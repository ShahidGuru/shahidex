import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { LiveDemo } from "@/components/home/live-demo";
import {
  FaqNewsletter, IndustriesPhotos, InsightsRows, PlatformsStrip, ProcessRow, ServicesRow, SuccessStories, TrustCards,
} from "@/components/home/design-sections";
import { hasImage } from "@/components/ui/photo";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema, pageMetadata } from "@/lib/seo";
import { homeFaqs } from "@/content/site-content";
import { site } from "@/config/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: `${site.name} — AI Automation, Chatbots & CRM Solutions`,
    description: site.description,
    path: "/",
  }),
  title: { absolute: `${site.name} — AI Automation, Chatbots & CRM Solutions` },
};

const HERO_IMAGE = "/images/hero-hand.jpg";

export default function HomePage() {
  return (
    <>
      <Hero heroImage={hasImage(HERO_IMAGE) ? HERO_IMAGE : undefined} />
      <PlatformsStrip />
      <ServicesRow />
      <LiveDemo />
      <IndustriesPhotos />
      <ProcessRow />
      <SuccessStories />
      <TrustCards />
      <InsightsRows />
      <FaqNewsletter />
      <JsonLd data={faqSchema(homeFaqs.slice(0, 4))} />
    </>
  );
}
