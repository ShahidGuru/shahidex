import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { IntegrationsStrip, Problems, ServicesGrid } from "@/components/home/sections-a";
import { LiveDemo } from "@/components/home/live-demo";
import { CaseStudiesPreview, Commitments, FinalCta, HomeFaq, Industries, LatestArticles, Process } from "@/components/home/sections-b";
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

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntegrationsStrip />
      <Problems />
      <ServicesGrid />
      <LiveDemo />
      <Industries />
      <Process />
      <CaseStudiesPreview />
      <Commitments />
      <LatestArticles />
      <HomeFaq />
      <FinalCta />
      <JsonLd data={faqSchema(homeFaqs)} />
    </>
  );
}
