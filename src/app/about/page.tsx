import type { Metadata } from "next";
import { Compass, Eye, Target, Users } from "lucide-react";
import { site } from "@/config/site";
import { integrations, process } from "@/content/site-content";
import { PageHero, Pills, Section } from "@/components/inner/page-parts";
import { Commitments, FinalCta } from "@/components/home/sections-b";
import { Reveal, SpotlightCard, Stagger, StaggerItem } from "@/components/ui/motion";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us — International AI Automation Agency",
  description: `${site.name} is an international AI automation agency helping growing service businesses worldwide — with a focus on the US, UK, Canada, Australia, Germany and France — work smarter.`,
  path: "/about",
});

export default function AboutPage() {
  const cards = [
    { Icon: Target, title: "Mission", text: "Help growing businesses capture more leads, remove repetitive work and serve customers better — with systems they understand and control." },
    { Icon: Eye, title: "Vision", text: "A world where small teams have the same operational leverage as large ones, without giving up the human touch." },
    { Icon: Compass, title: "Approach", text: "Process first, tools second. We simplify before we automate, keep humans in the loop, and document everything we build." },
  ];
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow={`About ${site.name}`}
        icon="briefcase"
        title={<>{site.tagline.split(". ")[0]}. <span className="text-gradient">{site.tagline.split(". ")[1]}</span></>}
        text={`${site.name} is an ${site.category.toLowerCase()}. We help small and medium-sized service businesses across ${site.markets.join(", ")} turn scattered tools and manual processes into reliable, intelligent systems.`}
      />
      <Section>
        <Stagger className="grid gap-5 md:grid-cols-3">
          {cards.map(({ Icon, title, text }) => (
            <StaggerItem key={title}>
              <SpotlightCard className="h-full p-7">
                <Icon className="size-7 text-sky" />
                <h2 className="mt-4 text-xl font-semibold">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section eyebrow="How we work" title="Our approach in four steps">
        <ol className="grid gap-4 md:grid-cols-4">
          {process.map((p, i) => (
            <Reveal key={p.title} as="li" delay={i * 0.08} className="rounded-2xl border border-line bg-navy-800/50 p-5">
              <span className="font-display text-3xl font-bold text-gradient">0{i + 1}</span>
              <h3 className="mt-2 font-semibold">{p.title}</h3>
              <p className="mt-1 text-sm text-muted">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Team" title="The people behind the systems">
        {/* TODO(owner): replace with genuine team members, photos and qualifications. */}
        <Reveal>
          <div className="flex flex-col items-start gap-5 rounded-2xl border border-dashed border-sky/40 bg-navy-800/40 p-7 md:flex-row md:items-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-electric/15 text-sky"><Users className="size-7" /></span>
            <p className="text-sm leading-relaxed text-muted">
              <span className="font-semibold text-ink">Team profiles coming soon.</span> We&apos;re adding introductions to the specialists who design, build and support your systems.
            </p>
          </div>
        </Reveal>
      </Section>

      <Section eyebrow="Technologies" title="Tools we build with"><Pills items={integrations} /></Section>
      <Commitments />
      <FinalCta />
    </>
  );
}
