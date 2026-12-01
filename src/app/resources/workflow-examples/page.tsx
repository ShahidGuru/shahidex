import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bell, Bot, Cog, UserCheck, Zap } from "lucide-react";
import { workflowExamples, type StepKind } from "@/content/workflow-examples";
import { PageHero, Section } from "@/components/inner/page-parts";
import { FinalCta } from "@/components/home/sections-b";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "6 Automation Workflow Examples (With Diagrams)",
  description: "Six step-by-step automation workflows — lead to CRM, chatbot booking, follow-up, onboarding, support escalation and invoice processing — with tools, AI role and human checkpoints.",
  path: "/resources/workflow-examples",
});

const KIND: Record<StepKind, { label: string; Icon: typeof Zap; cls: string }> = {
  trigger: { label: "Trigger", Icon: Zap, cls: "border-cyan/50 bg-cyan/10 text-cyan" },
  ai: { label: "AI step", Icon: Bot, cls: "border-violet-400/50 bg-violet-400/10 text-violet-300" },
  action: { label: "Automated action", Icon: Cog, cls: "border-sky/50 bg-sky/10 text-sky" },
  notify: { label: "Notification", Icon: Bell, cls: "border-electric/50 bg-electric/10 text-sky" },
  human: { label: "Human checkpoint", Icon: UserCheck, cls: "border-amber-300/50 bg-amber-300/10 text-amber-300" },
};

export default function WorkflowExamplesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Knowledge Centre", path: "/resources" }, { name: "Workflow examples", path: "/resources/workflow-examples" }]}
        eyebrow="Workflow examples"
        icon="process"
        title={<>Six automation workflows, <span className="text-gradient">step by step</span></>}
        text="How common small-business processes can be automated — what triggers each one, where AI helps, where a person stays in charge, and what can go wrong. These are illustrative designs showing how we typically build them, not reports of specific client projects."
      />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: "Six business automation workflow examples", url: absoluteUrl("/resources/workflow-examples"), author: { "@id": absoluteUrl("/#organization") }, publisher: { "@id": absoluteUrl("/#organization") }, datePublished: "2026-12-02" }} />

      <Section>
        <div className="flex flex-wrap gap-2" aria-label="Diagram key">
          {Object.values(KIND).map(({ label, Icon, cls }) => (
            <span key={label} className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${cls}`}><Icon className="size-3.5" aria-hidden />{label}</span>
          ))}
        </div>
        <nav aria-label="Workflows on this page" className="mt-6">
          <ol className="grid gap-2 text-sm sm:grid-cols-2">
            {workflowExamples.map((w, i) => <li key={w.id}><a href={`#${w.id}`} className="text-sky hover:underline">{i + 1}. {w.title}</a></li>)}
          </ol>
        </nav>
      </Section>

      {workflowExamples.map((w, i) => (
        <section key={w.id} id={w.id} className="container-x scroll-mt-28 py-10">
          <article className="rounded-3xl border border-line bg-navy-800/40 p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky">Workflow {i + 1} · {w.status}</p>
            <h2 className="mt-2 text-balance text-2xl font-bold">{w.title}</h2>
            <p className="mt-2 text-muted"><span className="font-semibold text-ink">Problem it solves:</span> {w.problem}</p>

            <figure className="mt-6">
              <ol className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-stretch">
                {w.steps.map((s, j) => {
                  const k = KIND[s.kind];
                  return (
                    <li key={j} className="flex items-center gap-3 lg:flex-1 lg:basis-[15%]">
                      <div className={`flex h-full w-full flex-col gap-2 rounded-2xl border p-4 ${k.cls}`}>
                        <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider"><k.Icon className="size-3.5" aria-hidden />{j + 1}. {k.label}</span>
                        <span className="text-sm leading-snug text-ink/90">{s.text}</span>
                      </div>
                      {j < w.steps.length - 1 && <ArrowRight aria-hidden className="hidden size-4 shrink-0 text-muted lg:block" />}
                    </li>
                  );
                })}
              </ol>
              <figcaption className="mt-3 text-xs text-muted">Diagram: {w.title} ({w.steps.length} steps).</figcaption>
            </figure>

            <dl className="mt-6 grid gap-4 text-sm md:grid-cols-2">
              <div><dt className="font-semibold text-ink">Typical tools</dt><dd className="mt-1 text-muted">{w.tools.join(" · ")}</dd></div>
              <div><dt className="font-semibold text-ink">Where AI helps</dt><dd className="mt-1 text-muted">{w.aiRole}</dd></div>
              <div><dt className="font-semibold text-ink">Human checkpoint</dt><dd className="mt-1 text-muted">{w.humanCheckpoint}</dd></div>
              <div><dt className="font-semibold text-ink">What can go wrong</dt><dd className="mt-1 text-muted">{w.whatCanGoWrong}</dd></div>
            </dl>
            <Link href={`/services/${w.service.slug}`} className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky hover:underline">
              Related service: {w.service.label} <ArrowRight className="size-4" />
            </Link>
          </article>
        </section>
      ))}

      <Section eyebrow="Next step" title="Want one of these built for your business?">
        <p className="max-w-2xl text-muted">
          Each workflow is adapted to your tools and rules. See fixed-price packages on the <Link href="/pricing" className="text-sky hover:underline">pricing page</Link>, estimate your savings with the <Link href="/resources/automation-roi-calculator" className="text-sky hover:underline">ROI calculator</Link>, or read more guides in the <Link href="/resources" className="text-sky hover:underline">Knowledge Centre</Link>.
        </p>
      </Section>
      <FinalCta />
    </>
  );
}
