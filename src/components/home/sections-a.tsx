import Link from "next/link";
import { services as allServices } from "@/content/services";
import { ArrowRight } from "lucide-react";
import { integrations, problems } from "@/content/site-content";
import { IconTile } from "@/components/ui/icon";
import { Reveal, SectionHeading, SpotlightCard, Stagger, StaggerItem } from "@/components/ui/motion";
import type { IconKey } from "@/content/types";

/* ───────── Integrations marquee ───────── */
export function IntegrationsStrip() {
  const row = [...integrations, ...integrations];
  return (
    <section aria-label="Technologies we work with" className="relative border-y border-line/70 bg-navy-950/60 py-7">
      <div className="container-x flex flex-col items-center gap-6 md:flex-row">
        <p className="shrink-0 border-l-2 border-electric pl-3 text-xs font-semibold uppercase leading-snug tracking-[0.14em] text-muted">
          Built with the tools
          <br />
          you already use
        </p>
        <div className="mask-fade-x relative w-full overflow-hidden">
          <ul className="flex w-max animate-marquee gap-12 hover:[animation-play-state:paused]">
            {row.map((name, i) => (
              <li key={i} aria-hidden={i >= integrations.length} className="flex items-center gap-2 whitespace-nowrap font-display text-lg font-semibold text-muted/80 transition-colors hover:text-ink">
                <span className="size-2 rounded-full bg-gradient-to-br from-sky to-electric" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="sr-only">Integrations include {integrations.join(", ")}. Product names are trademarks of their respective owners.</p>
    </section>
  );
}

/* ───────── Problems we solve ───────── */
export function Problems() {
  return (
    <section className="container-x py-24">
      <SectionHeading
        eyebrow="The problem"
        title={<>Growth stalls when your team is <span className="text-gradient">buried in admin</span></>}
        text="Most service businesses don't need more software. They need the tools they already have to work together — and to stop relying on memory."
      />
      <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {problems.map((p, i) => (
          <StaggerItem key={p.title}>
            <SpotlightCard className="h-full p-6">
              <div className="flex items-center justify-between">
                <IconTile name={p.icon} />
                <span className="font-display text-4xl font-bold text-line">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

/* ───────── Services grid ───────── */
const homeServices: { title: string; text: string; href: string; icon: IconKey }[] = [
  { title: "AI Business Automation", text: "Streamline operations and eliminate repetitive tasks.", href: "/services/ai-automation", icon: "bot" },
  { title: "AI Chatbots & AI Agents", text: "Engage visitors and answer approved questions instantly.", href: "/services/ai-chatbot-development", icon: "chat" },
  { title: "CRM & Sales Automation", text: "Capture every lead and turn enquiries into revenue.", href: "/services/crm-automation", icon: "crm" },
  { title: "Custom AI Integrations", text: "Connect AI to your tools securely and scale with confidence.", href: "/services/api-integration", icon: "plug" },
  { title: "AI Receptionist", text: "Never let an enquiry end at voicemail again.", href: "/services/ai-receptionist", icon: "phone" },
  { title: "Appointment Assistants", text: "Let customers book real available slots automatically.", href: "/solutions/appointment-booking-automation", icon: "calendar" },
];

export function ServicesGrid() {
  return (
    <section className="relative py-24">
      <div aria-hidden className="absolute inset-x-0 top-1/2 -z-10 h-96 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(40,123,255,0.12),transparent_70%)]" />
      <div className="container-x">
        <SectionHeading
          eyebrow="Our services"
          title="Intelligent Solutions for Modern Businesses"
          text="From AI automation to CRM integration, we provide end-to-end solutions to help you work smarter and grow faster."
        />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" gap={0.07}>
          {homeServices.map((s) => (
            <StaggerItem key={s.title}>
              <Link href={s.href} className="group block h-full rounded-2xl">
                <SpotlightCard className="relative h-full overflow-hidden p-7">
                  <div aria-hidden className="absolute -right-10 -top-10 size-36 rounded-full bg-electric/10 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:bg-electric/25" />
                  <div className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110 group-hover:rotate-[-4deg]">
                    <IconTile name={s.icon} size="lg" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-sky">
                    Learn more
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                  <span aria-hidden className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-electric to-cyan transition-all duration-500 group-hover:w-full" />
                </SpotlightCard>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-10 text-center">
          <Link href="/services" className="text-sm font-semibold text-sky hover:text-ink">View all {allServices.length} services →</Link>
        </Reveal>
      </div>
    </section>
  );
}
