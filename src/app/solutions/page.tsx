import type { Metadata } from "next";
import { solutions } from "@/content/solutions";
import { LinkCards, PageHero, Section } from "@/components/inner/page-parts";
import { FinalCta } from "@/components/home/sections-b";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI Solutions: Receptionist, Booking, Lead Qualification & More",
  description: "Ready-to-tailor AI solutions: AI receptionist, appointment booking, lead qualification, automated follow-ups, customer support and client onboarding.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Solutions", path: "/solutions" }]}
        eyebrow="Solutions"
        icon="calendar"
        title={<>Proven building blocks, <span className="text-gradient">tailored to you</span></>}
        text="Each solution explains how it works, what it can't do, and exactly when a human steps in."
      />
      <Section>
        <LinkCards items={solutions.map((s) => ({ href: `/solutions/${s.slug}`, title: s.name, text: s.short, icon: s.icon }))} />
      </Section>
      <FinalCta />
    </>
  );
}
