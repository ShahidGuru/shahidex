import { LinkCards, Section } from "@/components/inner/page-parts";
import type { Metadata } from "next";
import { PageHero } from "@/components/inner/page-parts";
import { FinalCta } from "@/components/home/sections-b";
import { IndustriesExplorerSection } from "@/components/home/design-sections";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Industries We Serve",
  description: "AI automation, chatbots and CRM workflows for dental, law, real estate, home services, med spas, auto repair, insurance, accounting, agencies and e-commerce.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Industries", path: "/industries" }]}
        eyebrow="Industries"
        icon="home"
        title={<>Built for businesses where <span className="text-gradient">every call counts</span></>}
        text="Dental practices, law firms, real estate, home services, med spas, auto repair and insurance — the industries where published research shows unanswered calls and slow follow-up cost the most."
      />
      <IndustriesExplorerSection />
      <Section eyebrow="Also" title="Education">
        <LinkCards items={[{ href: "/industries/education", title: "Tutors, schools and course creators", text: "Booking, admissions, e-signed consent forms, course setup and accessible PDFs.", icon: "school" }]} />
      </Section>
      <FinalCta />
    </>
  );
}
