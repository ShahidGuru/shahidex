import type { Metadata } from "next";
import { PageHero, Section } from "@/components/inner/page-parts";
import { ProjectGrid } from "@/components/inner/project-grid";
import { FinalCta } from "@/components/home/sections-b";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio — AI Automation & Chatbot Projects",
  description: "A selection of AI automation, chatbot and CRM systems we've built, including clearly labelled demonstration projects.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Portfolio", path: "/portfolio" }]} eyebrow="Portfolio" icon="plug" title={<>Systems we&apos;ve <span className="text-gradient">designed and built</span></>} text="Demonstration projects are labelled as such. Client work appears only with permission." />
      <Section><ProjectGrid /></Section>
      <FinalCta />
    </>
  );
}
