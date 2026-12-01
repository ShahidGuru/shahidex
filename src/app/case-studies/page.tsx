import type { Metadata } from "next";
import { PageHero, Section } from "@/components/inner/page-parts";
import { ProjectGrid } from "@/components/inner/project-grid";
import { FinalCta } from "@/components/home/sections-b";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI Automation Case Studies & Demo Builds",
  description: "How we approach AI automation, chatbot and CRM projects — demonstration builds today, verified client case studies as they are approved.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Case Studies", path: "/case-studies" }]}
        eyebrow="Case studies"
        icon="clipboard"
        title={<>How we build — <span className="text-gradient">shown, not claimed</span></>}
        text="The projects below are demonstration builds that show our process and architecture. Verified client case studies — with results measured and approved by the client — will be added here."
      />
      <Section><ProjectGrid detailed /></Section>
      <FinalCta />
    </>
  );
}
