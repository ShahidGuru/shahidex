import Link from "next/link";
import {
  ArrowRight, Atom, BadgeCheck, ChartNoAxesColumnIncreasing, FileText, Infinity as InfinityIcon, Quote, Rocket,
  ShieldCheck, Sparkles, Unlock, UserCheck, Workflow,
} from "lucide-react";
import { industries } from "@/content/industries";
import { caseStudies, homeFaqs, process } from "@/content/site-content";
import { platforms as reviewPlatforms, reviews } from "@/content/proof";
import { publishedArticles } from "@/content/articles";
import { Icon } from "@/components/ui/icon";
import { Photo, hasImage } from "@/components/ui/photo";
import { Reveal, SectionHeading, SpotlightCard, Stagger, StaggerItem } from "@/components/ui/motion";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import type { IconKey } from "@/content/types";
import { IndustryExplorer } from "./industry-explorer";

export const img = {
  industry: (slug: string) => `/images/industries/${slug}.jpg`,
  caseStudy: (slug: string) => `/images/cases/${slug}.jpg`,
  post: (slug: string) => `/images/blog/${slug}.jpg`,
};

const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

/** Small pill link used in section headers ("View All …"). */
function PillLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1.5 rounded-full border border-sky/40 bg-navy-800/60 px-4 py-2 text-xs font-semibold text-sky transition hover:border-sky hover:bg-electric hover:text-white">
      {children}
      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

/* ───────── Platforms strip ───────── */
const platforms = [
  { name: "OpenAI", Icon: Sparkles },
  { name: "n8n", Icon: Workflow },
  { name: "HubSpot", Icon: Atom },
  { name: "GoHighLevel", Icon: ChartNoAxesColumnIncreasing },
  { name: "Make", Icon: InfinityIcon },
];

export function PlatformsStrip() {
  return (
    <section aria-label="Platforms we build with" className="relative overflow-hidden border-y border-line/70 bg-navy-950/70">
      <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-sky/10 to-transparent [animation:sheen_7s_ease-in-out_infinite]" />
      <div className="container-x flex flex-col items-center gap-6 py-7 md:flex-row md:gap-10">
        <p className="shrink-0 border-l-2 border-electric pl-3 text-[11px] font-bold uppercase leading-snug tracking-[0.14em] text-sky">
          Built on platforms
          <br />
          <span className="text-muted">trusted by industry leaders</span>
        </p>
        <Stagger className="grid w-full grid-cols-2 items-center gap-6 sm:grid-cols-3 md:grid-cols-5" gap={0.08}>
          {platforms.map(({ name, Icon: I }, i) => (
            <StaggerItem key={name} className={`group flex items-center justify-center gap-2 ${i > 0 ? "md:border-l md:border-line/60" : ""}`}>
              <I className="size-6 text-muted transition-all duration-300 group-hover:scale-110 group-hover:text-sky" strokeWidth={1.8} />
              <span className="font-display text-lg font-semibold text-ink/80 transition-colors group-hover:text-ink">{name}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
      <p className="sr-only">Product names are trademarks of their respective owners and do not imply endorsement.</p>
    </section>
  );
}

/* ───────── Services row (6 cards) ───────── */
const homeServices: { title: string; text: string; href: string; icon: IconKey }[] = [
  { title: "AI Business Automation", text: "Streamline operations and eliminate repetitive tasks.", href: "/services/ai-automation", icon: "bot" },
  { title: "AI Chatbots & AI Agents", text: "Engage customers and answer questions instantly.", href: "/services/ai-chatbot-development", icon: "chat" },
  { title: "CRM & Sales Automation", text: "Capture more leads and turn enquiries into revenue.", href: "/services/crm-automation", icon: "crm" },
  { title: "Custom Integrations", text: "Connect your tools and scale your business.", href: "/services/api-integration", icon: "plug" },
  { title: "AI Receptionist", text: "Never miss a call or customer enquiry again.", href: "/services/ai-receptionist", icon: "phone" },
  { title: "Appointment Assistants", text: "Book appointments automatically.", href: "/solutions/appointment-booking-automation", icon: "calendar" },
];

export function ServicesRow() {
  return (
    <section className="relative py-24">
      <div aria-hidden className="absolute inset-x-0 top-1/2 -z-10 h-96 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(40,123,255,0.14),transparent_70%)]" />
      <div className="container-x">
        <SectionHeading eyebrow="Our services" title="Intelligent Solutions for Modern Businesses" text="From AI automation to CRM integration, we provide end-to-end solutions to help you work smarter and grow faster." />
        <Stagger className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6" gap={0.07}>
          {homeServices.map((s, i) => (
            <StaggerItem key={s.title}>
              <Link href={s.href} className="group block h-full rounded-2xl">
                <SpotlightCard className="relative flex h-full flex-col items-center overflow-hidden px-4 pb-6 pt-7 text-center">
                  <div aria-hidden className="absolute inset-x-6 -top-10 h-24 rounded-full bg-electric/20 blur-2xl transition-all duration-500 group-hover:bg-electric/40" />
                  <span className="relative grid size-16 animate-float place-items-center rounded-2xl bg-gradient-to-br from-sky/40 via-electric/30 to-transparent text-sky ring-1 ring-sky/40 shadow-[0_0_30px_-4px_rgba(40,123,255,0.9)] transition-transform duration-500 group-hover:scale-110" style={{ animationDelay: `${i * 0.4}s` }}>
                    <Icon name={s.icon} className="size-8 drop-shadow-[0_0_8px_rgba(69,163,255,0.9)]" strokeWidth={1.6} />
                  </span>
                  <h3 className="relative mt-5 text-[0.95rem] font-semibold leading-snug text-ink">{s.title}</h3>
                  <p className="relative mt-2 flex-1 text-xs leading-relaxed text-muted">{s.text}</p>
                  <span className="relative mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky">
                    Learn More <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span aria-hidden className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 bg-gradient-to-r from-electric to-cyan transition-all duration-500 group-hover:w-full" />
                </SpotlightCard>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ───────── Industries with photos ───────── */
const homeIndustrySlugs = ["dental-practices", "law-firms", "real-estate", "home-services", "med-spas", "auto-repair"];

export function IndustriesExplorerSection() {
  return (
    <section className="relative py-24">
      <div aria-hidden className="absolute inset-x-0 top-1/3 -z-10 h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(40,123,255,0.12),transparent_70%)]" />
      <div className="container-x">
        <SectionHeading eyebrow="Industries we serve" title="Built for Businesses Where Every Call Counts" text="We focus on the industries where research shows missed calls and slow follow-up cost the most. Pick yours to see the problem and exactly how we fix it." />
        <IndustryExplorer />
      </div>
    </section>
  );
}

export function IndustriesPhotos({ all = false }: { all?: boolean }) {
  const list = all ? industries : homeIndustrySlugs.map((s) => industries.find((i) => i.slug === s)!);
  return (
    <section className="container-x py-24">
      <SectionHeading eyebrow="Industries" title="Tailored AI Solutions for Every Industry" text="Whether you're a local business or a growing enterprise, Shahidex has the expertise to help you succeed." />
      <Stagger className={`mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 ${all ? "lg:grid-cols-4" : "lg:grid-cols-6"}`} gap={0.07}>
        {list.map((ind) => (
          <StaggerItem key={ind.slug}>
            <Link href={`/industries/${ind.slug}`} className="group relative block aspect-[4/3.6] overflow-hidden rounded-2xl border border-line bg-navy-800 transition-all duration-500 hover:-translate-y-1.5 hover:border-sky/60 hover:shadow-[0_25px_60px_-25px_rgba(40,123,255,0.9)]">
              <div className="absolute inset-0 transition-transform duration-[1.2s] ease-out group-hover:scale-110">
                <Photo src={img.industry(ind.slug)} alt={`${ind.name} business`} icon={ind.icon} sizes="(min-width: 1024px) 17vw, 50vw" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-electric/10 transition-opacity duration-500 group-hover:opacity-80" />
              <div className="absolute inset-0 flex flex-col items-center justify-end p-4 text-center">
                {hasImage(img.industry(ind.slug)) && (
                  <span className="grid size-11 place-items-center rounded-xl border border-white/30 bg-white/10 text-white backdrop-blur transition-all duration-500 group-hover:-translate-y-1 group-hover:border-sky group-hover:bg-electric/60">
                    <Icon name={ind.icon} className="size-5" strokeWidth={1.7} />
                  </span>
                )}
                <h3 className="mt-3 text-sm font-semibold text-white">{ind.name}</h3>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
      {!all && (
        <Reveal className="mt-8 text-center">
          <PillLink href="/industries">View all industries</PillLink>
        </Reveal>
      )}
    </section>
  );
}

/* ───────── Process row ───────── */
function CoreArt() {
  if (hasImage("/images/process-core.jpg")) {
    return (
      <div className="relative aspect-square w-full max-w-[280px] animate-float overflow-hidden rounded-3xl [mask-image:radial-gradient(circle,#000_55%,transparent_75%)]">
        <Photo src="/images/process-core.jpg" alt="" sizes="280px" />
      </div>
    );
  }
  // Code-drawn isometric stack fallback
  return (
    <div aria-hidden className="relative grid aspect-square w-full max-w-[260px] place-items-center [perspective:800px]">
      <div className="relative size-40 animate-float [transform:rotateX(58deg)_rotateZ(45deg)] [transform-style:preserve-3d]">
        {[0, 1, 2].map((i) => (
          <div key={i} className="absolute inset-0 rounded-2xl border border-sky/50 bg-electric/10 shadow-[0_0_40px_rgba(40,123,255,0.5)]" style={{ transform: `translateZ(${i * 22}px) scale(${1 - i * 0.18})` }} />
        ))}
        <div className="absolute inset-[30%] grid place-items-center rounded-xl bg-gradient-to-br from-sky to-electric font-display text-xl font-extrabold text-white shadow-[0_0_40px_rgba(69,163,255,1)] [transform:translateZ(70px)_rotateZ(-45deg)]">AI</div>
      </div>
    </div>
  );
}

export function ProcessRow() {
  return (
    <section className="relative overflow-hidden border-y border-line/60 bg-gradient-to-b from-navy-950/40 via-electric/[0.06] to-navy-950/40 py-20">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[0.8fr_2.2fr]">
        <Reveal className="flex justify-center"><CoreArt /></Reveal>
        <div>
          <SectionHeading eyebrow="Our process" title="A Simple Path to Smarter Business" />
          <Stagger className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4" gap={0.18}>
            {process.map((p, i) => (
              <StaggerItem key={p.title} className="relative flex gap-4">
                <div className="relative grid size-12 shrink-0 place-items-center">
                  <span className="absolute inset-0 animate-pulse-ring rounded-full border border-sky/70" style={{ animationDelay: `${i * 0.8}s` }} />
                  <span className="relative grid size-12 place-items-center rounded-full border-[3px] border-white bg-navy-900 font-display text-base font-bold text-ink shadow-[0_0_24px_-2px_rgba(40,123,255,1)]">{i + 1}</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-ink">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
                </div>
                {i < process.length - 1 && (
                  <svg aria-hidden viewBox="0 0 40 12" className="absolute -right-7 top-4 hidden h-3 w-10 lg:block">
                    <path d="M0 6h32" stroke="#45a3ff" strokeWidth="1.5" strokeDasharray="4 4" className="[animation:dash-flow_1.2s_linear_infinite]" />
                    <path d="M30 1l6 5-6 5" fill="none" stroke="#45a3ff" strokeWidth="1.5" />
                  </svg>
                )}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* ───────── Success stories (demonstration builds) ───────── */
export function SuccessStories() {
  return (
    <section className="container-x py-24">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading align="left" eyebrow="See what we build" title="Real Systems. Built to Perform." text="Demonstration builds that show how our systems work. Verified client results will be published with permission." />
        <Reveal><PillLink href="/case-studies">View All Case Studies</PillLink></Reveal>
      </div>
      <Stagger className="mt-12 grid gap-5 lg:grid-cols-3">
        {caseStudies.map((c) => (
          <StaggerItem key={c.slug}>
            <Link href="/case-studies" className="group block h-full">
              <SpotlightCard tilt={false} className="flex h-full overflow-hidden">
                <div className="relative w-[42%] shrink-0 overflow-hidden">
                  <div className="absolute inset-0 transition-transform duration-[1.2s] group-hover:scale-110">
                    <Photo src={img.caseStudy(c.slug)} alt={c.title} icon={c.icon} sizes="(min-width: 1024px) 14vw, 40vw" />
                  </div>
                  <span className="absolute left-2 top-2 rounded-full bg-navy-950/80 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-200 ring-1 ring-amber-300/40 backdrop-blur">Demo</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-sky">{c.industry}</p>
                  <h3 className="mt-1 font-semibold text-ink">{c.title}</h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-muted">{c.summary}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-sky">
                    Read Case Study <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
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

/* ───────── Client reviews (real, copied word for word) ───────── */
export function ClientReviews() {
  return (
    <section className="container-x py-24" aria-labelledby="client-reviews">
      <SectionHeading eyebrow="Client reviews" title="What Clients Say" text="Real reviews from past projects, copied word for word from the platforms where the work was done." />
      <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r) => (
          <StaggerItem key={r.name + r.date}>
            <SpotlightCard className="group relative flex h-full flex-col p-6">
              <Quote aria-hidden className="absolute right-5 top-5 size-8 text-electric/25" />
              <p className="inline-flex w-fit items-center gap-1.5 rounded-full bg-electric/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-sky">
                <BadgeCheck className="size-3.5" aria-hidden /> {r.service}
              </p>
              <blockquote className="mt-4 flex flex-1 flex-col">
                <p className="flex-1 text-sm leading-relaxed text-ink/90">&ldquo;{r.quote}&rdquo;</p>
                <footer className="mt-5 border-t border-line pt-4">
                  <p className="text-sm font-semibold text-ink">{r.name}{r.location ? <span className="font-normal text-muted"> · {r.location}</span> : null}</p>
                  <p className="mt-0.5 text-xs text-muted">{r.project}</p>
                  <a href={reviewPlatforms[r.platform].url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs text-sky hover:underline">
                    {reviewPlatforms[r.platform].name} review · {r.date} ↗
                  </a>
                </footer>
              </blockquote>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
      <Reveal className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-muted">
        <BadgeCheck className="size-4 shrink-0 text-sky" /> Shared with each client&apos;s permission. Guru reviews are visible to signed-in Guru members.
      </Reveal>
    </section>
  );
}

/* ───────── Trust cards (testimonial layout, honest content) ───────── */
const promises = [
  { Icon: FileText, quote: "Every proposal separates our fee from software, AI usage and hosting costs — so you always know exactly what you're paying for.", name: "Transparent pricing", role: "Our commitment" },
  { Icon: UserCheck, quote: "Humans stay in control. Approval steps and easy hand-offs are built in for anything sensitive or customer-facing.", name: "Human oversight", role: "Our commitment" },
  { Icon: Unlock, quote: "You own your accounts, workflows and data. We document everything we build, so you're never locked in.", name: "No lock-in", role: "Our commitment" },
];

export function TrustCards() {
  return (
    <section className="relative py-24">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(40,123,255,0.1),transparent_65%)]" />
      <div className="container-x">
        <SectionHeading eyebrow="Our promise" title="Built on Trust From Day One" text="We don't publish invented reviews or inflated numbers. Here's what you can hold us to." />
        <Stagger className="mt-14 grid gap-5 md:grid-cols-3">
          {promises.map(({ Icon: I, quote, name, role }) => (
            <StaggerItem key={name}>
              <SpotlightCard className="group relative h-full p-6">
                <Quote aria-hidden className="absolute bottom-4 right-5 size-10 text-electric/20 transition-all duration-500 group-hover:rotate-12 group-hover:text-electric/40" />
                <div className="flex gap-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-gradient-to-br from-sky to-electric text-white ring-4 ring-electric/20 shadow-[0_0_24px_-4px_rgba(40,123,255,0.9)]">
                    <I className="size-6" />
                  </span>
                  <blockquote>
                    <p className="text-sm leading-relaxed text-ink/90">&ldquo;{quote}&rdquo;</p>
                    <footer className="mt-4">
                      <p className="text-sm font-semibold text-ink">{name}</p>
                      <p className="text-xs text-muted">{role}</p>
                    </footer>
                  </blockquote>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-8 flex items-center justify-center gap-2 text-xs text-muted">
          <ShieldCheck className="size-4 text-sky" /> Security first, always.
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── Insights: big row + small row with CTA ───────── */
function PostCard({ slug, small = false }: { slug: string; small?: boolean }) {
  const p = publishedArticles().find((x) => x.slug === slug)!;
  return (
    <Link href={`/blog/${p.slug}`} className="group block h-full">
      <SpotlightCard tilt={false} className="flex h-full flex-col overflow-hidden">
        <div className={`relative overflow-hidden ${small ? "aspect-[16/8]" : "aspect-[16/8.5]"}`}>
          <div className="absolute inset-0 transition-transform duration-[1.2s] group-hover:scale-110">
            <Photo src={img.post(p.slug)} alt={p.title} icon={p.icon} sizes={small ? "(min-width: 1024px) 20vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 to-transparent" />
        </div>
        <div className={`flex flex-1 items-end justify-between gap-3 ${small ? "p-4" : "p-5"}`}>
          <div>
            <time dateTime={p.date} className="text-[11px] text-muted">{fmtDate(p.date)}</time>
            <h3 className={`mt-1 font-semibold leading-snug text-ink transition-colors group-hover:text-sky ${small ? "text-sm" : "text-base"}`}>{p.title}</h3>
          </div>
          <ArrowRight className="mb-1 size-4 shrink-0 text-sky transition-transform group-hover:translate-x-1" />
        </div>
      </SpotlightCard>
    </Link>
  );
}

export function InsightsRows() {
  const sorted = publishedArticles().sort((a, b) => b.date.localeCompare(a.date));
  const first = sorted.slice(0, 3);
  const second = sorted.slice(3, 6);
  return (
    <section className="container-x py-24">
      <div className="relative">
        <SectionHeading eyebrow="Latest insights" title="Tips, Trends and Expert Advice" />
        <Reveal className="mt-6 flex justify-center md:absolute md:bottom-1 md:right-0 md:mt-0">
          <PillLink href="/blog">View All Articles</PillLink>
        </Reveal>
      </div>
      <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
        {first.map((p) => <StaggerItem key={p.slug}><PostCard slug={p.slug} /></StaggerItem>)}
      </Stagger>

      {second.length > 0 && (
        <div className="mt-16 grid gap-5 lg:grid-cols-[3fr_1.15fr]">
          <div>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky">More guides</p>
                <h3 className="mt-2 text-xl font-bold text-ink">Practical Playbooks</h3>
              </div>
              <PillLink href="/blog">View All Articles</PillLink>
            </div>
            <Stagger className="mt-6 grid gap-4 sm:grid-cols-3">
              {second.map((p) => <StaggerItem key={p.slug}><PostCard slug={p.slug} small /></StaggerItem>)}
            </Stagger>
          </div>
          <Reveal delay={0.15} className="h-full">
            <div className="relative h-full overflow-hidden rounded-3xl p-px">
              <div aria-hidden className="absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2 animate-[spin_7s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,#45a3ff_70deg,transparent_140deg,transparent_200deg,#287bff_260deg,transparent_320deg)]" />
              <div className="relative flex h-full flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-electric via-[#1d5fd6] to-navy-800 px-6 py-10 text-center">
                <div aria-hidden className="grid-bg absolute inset-0 rounded-3xl opacity-40" />
                <span className="relative grid size-14 animate-float place-items-center rounded-full bg-white/15 backdrop-blur"><Rocket className="size-7 text-white" /></span>
                <h3 className="relative mt-5 text-2xl font-bold leading-tight text-white">Ready to Transform Your Business?</h3>
                <p className="relative mt-3 text-sm text-white/80">Book a free discovery call and let&apos;s explore how Shahidex can help you grow.</p>
                <ButtonLink href="/book-a-call" arrow variant="secondary" className="relative mt-6 !border-white !bg-white !text-electric hover:!bg-ink">
                  Book a Discovery Call
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      )}
    </section>
  );
}

/* ───────── FAQ + newsletter ───────── */
export function FaqNewsletter() {
  return (
    <section className="border-y border-line/60 bg-navy-950/40 py-20">
      <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.5fr_1fr]">
        <div>
          <Reveal><p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky">Frequently asked questions</p></Reveal>
          <Reveal delay={0.05}><h2 className="mt-3 text-3xl font-bold text-ink">Got Questions?</h2></Reveal>
          <Reveal delay={0.1}><p className="mt-3 text-sm leading-relaxed text-muted">Find answers to the most common questions about our AI automation services.</p></Reveal>
          <Reveal delay={0.15} className="mt-6"><ButtonLink href="/faq" arrow>View FAQ</ButtonLink></Reveal>
        </div>
        <Reveal delay={0.1}><Accordion items={homeFaqs.slice(0, 4)} /></Reveal>
        <Reveal delay={0.2}>
          <div className="glass rounded-3xl p-6">
            <h2 className="text-lg font-semibold text-ink">Subscribe to Our Newsletter</h2>
            <p className="mt-1 mb-4 text-sm text-muted">Get the latest insights and updates.</p>
            <NewsletterForm source="home-faq" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
