import type { Metadata } from "next";
import { Info, Wrench } from "lucide-react";
import { pricing } from "@/content/site-content";
import { PageHero, Section } from "@/components/inner/page-parts";
import { PricingTabs } from "@/components/inner/pricing-tabs";
import { FinalCta } from "@/components/home/sections-b";
import { Reveal, SpotlightCard } from "@/components/ui/motion";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing — AI Automation, Chatbot & CRM Packages",
  description: "Transparent starting prices for AI automation, chatbots and CRM automation, plus monthly maintenance. Third-party fees shown separately.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Pricing", path: "/pricing" }]}
        eyebrow="Pricing"
        title={<>Clear starting points. <span className="text-gradient">No surprises.</span></>}
        text="Every project is scoped individually, but you should know the ballpark before we talk. Software and usage fees are always listed separately."
      />
      <Section>
        <PricingTabs groups={pricing.groups} currency={pricing.currency} showPrices={pricing.showPrices} />
      </Section>
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <SpotlightCard tilt={false} className="h-full p-7">
              <Wrench className="size-6 text-sky" />
              <h2 className="mt-4 text-xl font-semibold">Monthly maintenance</h2>
              <p className="mt-2 text-muted">
                From <span className="font-semibold text-ink">${pricing.maintenance.price}/{pricing.maintenance.period}</span> depending on the system. Covers monitoring, fixes, small improvements and platform updates.
              </p>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.1}>
            <SpotlightCard tilt={false} className="h-full p-7">
              <Info className="size-6 text-amber-300" />
              <h2 className="mt-4 text-xl font-semibold">What&apos;s not included</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{pricing.disclaimer}</p>
            </SpotlightCard>
          </Reveal>
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
