import type { Metadata } from "next";
import { PageHero, Section } from "@/components/inner/page-parts";
import { ProjectGrid } from "@/components/inner/project-grid";
import { ClientCaseGrid } from "@/components/inner/client-case-grid";
import { FinalCta } from "@/components/home/sections-b";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl, breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { clientCaseStudies } from "@/content/client-case-studies";

export const metadata: Metadata = pageMetadata({
  title: "Case Studies: Jira, HubSpot and Form Automation Projects",
  description: "Real client projects by Shahidex: a full Jira setup, HubSpot integrations and form and document automation, plus clearly labelled demo builds.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Case Studies", path: "/case-studies" }]}
        eyebrow="Case studies"
        icon="clipboard"
        title={<>Real client work, <span className="text-gradient">shown, not claimed</span></>}
        text="Projects delivered for clients, published with their permission. Below them are demonstration builds that show how we approach common systems; those are labelled as demos and claim no client results."
      />
      <Section eyebrow="Client projects" title="Work delivered for clients">
        <ClientCaseGrid />
      </Section>
      <Section eyebrow="Demo builds" title="How we approach common systems">
        <ProjectGrid detailed />
      </Section>
      <FinalCta />
      <JsonLd
        data={[
          breadcrumbSchema([{ name: "Case Studies", path: "/case-studies" }]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Shahidex client case studies",
            itemListElement: clientCaseStudies.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/case-studies/${c.slug}`), name: c.title })),
          },
        ]}
      />
    </>
  );
}
