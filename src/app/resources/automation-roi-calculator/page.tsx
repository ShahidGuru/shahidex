import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/inner/page-parts";
import { RoiCalculator } from "@/components/resources/roi-calculator";
import { FinalCta } from "@/components/home/sections-b";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Automation ROI Calculator: Hours Saved & Payback",
  description: "Free calculator: estimate hours saved, monthly value and payback period for a business automation from your own numbers. Transparent formula, no sign-up.",
  path: "/resources/automation-roi-calculator",
});

export default function RoiCalculatorPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Knowledge Centre", path: "/resources" }, { name: "ROI calculator", path: "/resources/automation-roi-calculator" }]}
        eyebrow="Free tool"
        icon="process"
        title={<>Automation <span className="text-gradient">ROI calculator</span></>}
        text="Estimate how many hours an automation would save, what that time is worth, and how long it takes to pay back — using your own numbers. Nothing is stored or sent anywhere."
      />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: "Automation ROI calculator", url: absoluteUrl("/resources/automation-roi-calculator"), applicationCategory: "BusinessApplication", operatingSystem: "Any (web browser)", isAccessibleForFree: true, publisher: { "@id": absoluteUrl("/#organization") } }} />
      <Section>
        <RoiCalculator />
      </Section>
      <Section eyebrow="How it works" title="The formula, in plain English">
        <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-muted">
          <p><strong className="text-ink">Hours saved per month</strong> = times per week × minutes each time × share automated × 4.33 weeks ÷ 60.</p>
          <p><strong className="text-ink">Value of time saved</strong> = hours saved × hourly cost. <strong className="text-ink">Net monthly benefit</strong> = value of time saved − monthly running cost.</p>
          <p><strong className="text-ink">Payback period</strong> = one-off setup cost ÷ net monthly benefit. <strong className="text-ink">First-year result</strong> = net monthly benefit × 12 − setup cost.</p>
          <p>It deliberately leaves out harder-to-measure gains — such as leads won because you replied in minutes rather than hours — so treat the result as a conservative starting point. For what drives setup and running costs, read <Link href="/blog/ai-automation-cost" className="text-sky hover:underline">how much AI automation costs</Link>, or see fixed packages on the <Link href="/pricing" className="text-sky hover:underline">pricing page</Link>.</p>
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
