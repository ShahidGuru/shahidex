import Link from "next/link";
import { ArrowRight, BadgeCheck, FileText, ShieldCheck, Unlock, UserCheck, Rocket } from "lucide-react";
import { industries } from "@/content/industries";
import { caseStudies, homeFaqs, process } from "@/content/site-content";
import { publishedArticles } from "@/content/articles";
import { Icon, IconTile } from "@/components/ui/icon";
import { DrawLine, Reveal, SectionHeading, SpotlightCard, Stagger, StaggerItem } from "@/components/ui/motion";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";

const hues = [
  "from-[#1d4ed8]/50 to-[#0e7490]/30", "from-[#0369a1]/50 to-[#1e3a8a]/30", "from-[#2563eb]/50 to-[#312e81]/30", "from-[#0284c7]/50 to-[#164e63]/30",
  "from-[#4f46e5]/45 to-[#0c4a6e]/30", "from-[#0891b2]/45 to-[#1e40af]/30", "from-[#1e40af]/50 to-[#0f766e]/25", "from-[#3b82f6]/45 to-[#1e1b4b]/30",
];

/* ───────── Industries ───────── */
export function Industries() {
  return (
    <section className="container-x py-24">
      <SectionHeading eyebrow="Industries" title="Tailored AI Solutions for Every Industry" text="Whether you run a local trade business or a growing consultancy, we design around the way your industry actually works." />
      <Stagger className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4" gap={0.06}>
        {industries.map((ind, i) => (
          <StaggerItem key={ind.slug}>
            <Link href={`/industries/${ind.slug}`} className="group relative block aspect-[4/3.4] overflow-hidden rounded-2xl border border-line bg-navy-800 transition-all duration-500 hover:-translate-y-1.5 hover:border-sky/50 hover:shadow-[0_25px_60px_-25px_rgba(40,123,255,0.8)]">
              <div className={`absolute inset-0 bg-gradient-to-br ${hues[i % hues.length]} transition-opacity duration-500`} />
              <div className="grid-bg absolute inset-0 opacity-60" />
              <Icon name={ind.icon} className="absolute -bottom-6 -right-6 size-36 text-white/[0.07] transition-all duration-700 group-hover:-rotate-12 group-hover:scale-125 group-hover:text-white/[0.12]" strokeWidth={1.2} />
              <div className="relative flex h-full flex-col justify-between p-5">
                <span className="grid size-12 place-items-center rounded-xl border border-white/15 bg-white/10 text-white backdrop-blur transition-transform duration-500 group-hover:scale-110">
                  <Icon name={ind.icon} className="size-6" strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="font-semibold text-white">{ind.name}</h3>
                  <p className="mt-1 line-clamp-2 max-h-0 text-xs text-white/75 opacity-0 transition-all duration-500 group-hover:max-h-12 group-hover:opacity-100">{ind.short}</p>
                </div>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

/* ───────── Process ───────── */
export function Process() {
  return (
    <section className="relative overflow-hidden border-y border-line/60 bg-navy-950/50 py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Our process" title="A Simple Path to Smarter Business" />
        <div className="relative mt-16">
          <DrawLine className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-0.5 md:block" />
          <Stagger className="grid gap-10 md:grid-cols-4" gap={0.18}>
            {process.map((p, i) => (
              <StaggerItem key={p.title} className="relative text-center">
                <div className="relative mx-auto grid size-14 place-items-center">
                  <span className="absolute inset-0 animate-pulse-ring rounded-full border border-sky/60" style={{ animationDelay: `${i * 0.8}s` }} />
                  <span className="relative grid size-14 place-items-center rounded-full border-2 border-sky bg-navy-900 font-display text-lg font-bold text-ink shadow-[0_0_30px_-4px_rgba(40,123,255,0.9)]">{i + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-semibold text-ink">{p.title}</h3>
                <p className="mx-auto mt-2 max-w-[15rem] text-sm leading-relaxed text-muted">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* ───────── Case studies (demonstrations) ───────── */
export function CaseStudiesPreview() {
  return (
    <section className="container-x py-24">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading align="left" eyebrow="See what we build" title="Real Systems. Built to Show You How." text="These are demonstration builds that show our approach. Verified client case studies will be published with permission." />
        <Reveal>
          <ButtonLink href="/case-studies" variant="secondary" arrow>View all projects</ButtonLink>
        </Reveal>
      </div>
      <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
        {caseStudies.map((c) => (
          <StaggerItem key={c.slug}>
            <SpotlightCard className="group flex h-full flex-col overflow-hidden">
              <div className="relative h-40 overflow-hidden border-b border-line bg-gradient-to-br from-electric/30 via-navy-700 to-navy-800">
                <div className="grid-bg absolute inset-0" />
                <Icon name={c.icon} className="absolute left-1/2 top-1/2 size-20 -translate-x-1/2 -translate-y-1/2 text-sky/70 transition-transform duration-700 group-hover:scale-125" strokeWidth={1.2} />
                <span className="absolute left-4 top-4 rounded-full border border-amber-300/40 bg-amber-300/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-200">Demonstration</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-sky">{c.industry}</p>
                <h3 className="mt-2 text-lg font-semibold text-ink">{c.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{c.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {c.stack.map((t) => (
                    <span key={t} className="rounded-md border border-line bg-navy-900/60 px-2 py-0.5 text-[11px] text-muted">{t}</span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

/* ───────── Commitments (shown until verified testimonials exist) ───────── */
const promises = [
  { Icon: FileText, title: "Transparent pricing", text: "Every proposal separates our fee from software, AI usage and hosting costs." },
  { Icon: Unlock, title: "No lock-in", text: "You own your accounts, workflows and data. We document everything we build." },
  { Icon: UserCheck, title: "Humans stay in control", text: "Approval steps and hand-offs for anything sensitive or customer-facing." },
  { Icon: ShieldCheck, title: "Security first", text: "Secrets stay server-side, access is role-based, and personal data is minimised." },
];

export function Commitments() {
  return (
    <section className="container-x py-24">
      <SectionHeading eyebrow="How we work" title="Trust Is Built on How You Operate" text="We don't publish invented reviews or inflated numbers. Here's what you can hold us to instead." />
      <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {promises.map(({ Icon: I, title, text }) => (
          <StaggerItem key={title}>
            <SpotlightCard className="h-full p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-success/10 text-success ring-1 ring-success/30">
                <I className="size-5" />
              </span>
              <h3 className="mt-5 font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
      <Reveal className="mt-8 flex items-center justify-center gap-2 text-xs text-muted">
        <BadgeCheck className="size-4 text-sky" /> Verified client feedback will appear here once clients have approved it.
      </Reveal>
    </section>
  );
}

/* ───────── Latest articles ───────── */
export function LatestArticles() {
  return (
    <section className="container-x py-24">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading align="left" eyebrow="Latest insights" title="Tips, Trends and Expert Advice" />
        <Reveal>
          <ButtonLink href="/blog" variant="secondary" arrow>View all articles</ButtonLink>
        </Reveal>
      </div>
      <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
        {publishedArticles().map((p) => (
          <StaggerItem key={p.slug}>
            <Link href={`/blog/${p.slug}`} className="group block h-full">
              <SpotlightCard className="flex h-full flex-col overflow-hidden">
                <div className="relative h-44 overflow-hidden bg-gradient-to-br from-electric/40 via-navy-700 to-navy-900">
                  <div className="grid-bg absolute inset-0 transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 grid place-items-center">
                    <IconTile name={p.icon} size="lg" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-muted">
                    <time dateTime={p.date}>{new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</time> · {p.readMins} min read
                  </p>
                  <h3 className="mt-2 flex-1 text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-sky">{p.title}</h3>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky">
                    Read article <ArrowRight className="size-4 transition-transform group-hover:translate-x-1.5" />
                  </span>
                </div>
              </SpotlightCard>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

/* ───────── FAQ ───────── */
export function HomeFaq() {
  return (
    <section className="container-x grid gap-12 py-24 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <SectionHeading align="left" eyebrow="Frequently asked questions" title="Got Questions?" text="Answers to the most common questions about our AI automation services." />
        <Reveal delay={0.2} className="mt-8">
          <ButtonLink href="/contact" variant="secondary" arrow>Ask us anything</ButtonLink>
        </Reveal>
      </div>
      <Reveal delay={0.1}>
        <Accordion items={homeFaqs} />
      </Reveal>
    </section>
  );
}

/* ───────── Final CTA ───────── */
export function FinalCta() {
  return (
    <section className="container-x py-16">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] p-px">
          {/* Rotating gradient border */}
          <div aria-hidden className="absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 animate-[spin_8s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,#45a3ff_60deg,transparent_120deg,transparent_180deg,#287bff_240deg,transparent_300deg)]" />
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-electric via-[#1d5fd6] to-navy-800 px-6 py-16 text-center md:px-16">
            <div aria-hidden className="grid-bg absolute inset-0 opacity-40" />
            <div aria-hidden className="absolute -left-20 -top-20 size-72 rounded-full bg-cyan/30 blur-3xl" />
            <div className="relative">
              <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-white/15 backdrop-blur animate-float">
                <Rocket className="size-8 text-white" />
              </span>
              <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-bold text-white md:text-5xl">Ready to Transform Your Business?</h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">Book a free discovery call and let&apos;s explore where automation can save you time and win you more customers.</p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <ButtonLink href="/book-a-call" size="lg" arrow variant="secondary" className="!border-white !bg-white !text-electric hover:!bg-ink">
                  Book a Discovery Call
                </ButtonLink>
                <ButtonLink href="/pricing" size="lg" variant="secondary" className="!border-white/40 !bg-transparent !text-white hover:!bg-white/10">
                  See pricing
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
