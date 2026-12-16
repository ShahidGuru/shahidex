import { isCheckout } from "@/lib/checkout";
import type { Metadata } from "next";
import { ClipboardCheck, Info, Wrench } from "lucide-react";
import Link from "next/link";
import { pricing } from "@/content/site-content";
import { PageHero, Section } from "@/components/inner/page-parts";
import { PricingExplorer } from "@/components/pricing/pricing-explorer";
import { services } from "@/content/services";
import { FinalCta } from "@/components/home/sections-b";
import { Reveal, SpotlightCard } from "@/components/ui/motion";
import { pageMetadata, serviceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { servicePricing } from "@/content/service-pricing";

export const metadata: Metadata = pageMetadata({
  title: "Pricing — Automation, AI, CRM, Web & SEO Packages",
  description: "Transparent starting prices for every Shahidex service — AI automation, chatbots, AI receptionists, CRM, websites, SEO and Shopify. Order online in one click.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Pricing", path: "/pricing" }]}
        eyebrow="Pricing"
        title={<>Clear starting points. <span className="text-gradient">No surprises.</span></>}
        text="Pick a service, choose a package and order in one click. We confirm the scope and send your invoice via Contra — usually within one working day."
      />
      <Section className="pb-0">
        <Reveal>
          <div className="flex flex-col gap-4 rounded-2xl border border-emerald-300/30 bg-emerald-300/[0.06] p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <ClipboardCheck className="mt-0.5 size-6 shrink-0 text-emerald-200" aria-hidden />
              <div>
                <h2 className="text-lg font-semibold text-ink">Not sure where to start? Begin with a $300 process audit.</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">We map one process, show where time is lost and give you a prioritised automation plan. If you go ahead with the build, the $300 is credited in full against it.</p>
              </div>
            </div>
            <Link href="/services/business-process-automation#pricing" className="shrink-0 rounded-full bg-emerald-300 px-5 py-2.5 text-center text-sm font-semibold text-navy-950 hover:bg-emerald-200">See the audit</Link>
          </div>
        </Reveal>
      </Section>
      <Section>
        <PricingExplorer services={services.map((s) => ({ slug: s.slug, title: s.title, icon: s.icon, pillar: s.pillar }))} />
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
              {isCheckout(pricing.maintenance.checkoutUrl) && (
                <a href={pricing.maintenance.checkoutUrl} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-sky/60 hover:bg-white/10">
                  Subscribe via Contra <span aria-hidden>→</span>
                </a>
              )}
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
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Shahidex services and starting prices",
          itemListElement: services.map((sv, i) => {
            const { "@context": _ctx, ...item } = serviceSchema({ name: sv.title, description: sv.short, path: `/services/${sv.slug}`, offers: servicePricing[sv.slug] });
            void _ctx;
            return { "@type": "ListItem", position: i + 1, item };
          }),
        }}
      />
    </>
  );
}
