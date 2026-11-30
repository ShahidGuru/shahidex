import Link from "next/link";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Icon, IconTile } from "@/components/ui/icon";
import { Reveal, SpotlightCard, Stagger, StaggerItem } from "@/components/ui/motion";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/seo";
import type { IconKey, Workflow } from "@/content/types";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-xs text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="size-3 text-line" aria-hidden />}
              {i === all.length - 1 ? (
                <span aria-current="page" className="text-sky">{c.name}</span>
              ) : (
                <Link href={c.path} className="hover:text-ink">{c.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(all)} />
    </>
  );
}

export function PageHero({
  crumbs, eyebrow, title, text, icon, children,
}: { crumbs: Crumb[]; eyebrow: string; title: ReactNode; text?: string; icon?: IconKey; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-32 md:pb-20 md:pt-40">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -left-32 -top-20 size-[460px] rounded-full bg-electric/20 blur-[110px]" />
        <div className="absolute -right-20 top-10 size-[360px] rounded-full bg-sky/10 blur-[100px]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
      </div>
      {icon && (
        <div aria-hidden className="pointer-events-none absolute right-[6%] top-28 hidden lg:block">
          <div className="relative grid size-52 place-items-center">
            <span className="absolute inset-0 animate-pulse-ring rounded-full border border-sky/40" />
            <span className="absolute inset-6 animate-spin-slow rounded-full border border-dashed border-sky/30" />
            <span className="glass grid size-28 animate-float place-items-center rounded-3xl text-sky shadow-[0_0_60px_-10px_rgba(40,123,255,0.9)]">
              <Icon name={icon} className="size-12" strokeWidth={1.4} />
            </span>
          </div>
        </div>
      )}
      <div className="container-x">
        <Reveal y={10}><Breadcrumbs items={crumbs} /></Reveal>
        <Reveal delay={0.05}>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-sky">{eyebrow}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] md:text-[3.4rem]">{title}</h1>
        </Reveal>
        {text && (
          <Reveal delay={0.18}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{text}</p>
          </Reveal>
        )}
        {children && <Reveal delay={0.26} className="mt-8">{children}</Reveal>}
      </div>
    </section>
  );
}

export function Section({ title, eyebrow, children, className = "" }: { title?: string; eyebrow?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`container-x py-14 ${className}`}>
      {eyebrow && <Reveal><p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky">{eyebrow}</p></Reveal>}
      {title && <Reveal delay={0.05}><h2 className="mt-3 text-balance text-2xl font-bold md:text-3xl">{title}</h2></Reveal>}
      <div className={title ? "mt-8" : ""}>{children}</div>
    </section>
  );
}

export function CheckList({ items, cols = 2 }: { items: string[]; cols?: 1 | 2 | 3 }) {
  const c = cols === 3 ? "md:grid-cols-3" : cols === 2 ? "md:grid-cols-2" : "";
  return (
    <Stagger className={`grid gap-3 ${c}`} gap={0.05}>
      {items.map((it) => (
        <StaggerItem key={it} className="flex items-start gap-3 rounded-xl border border-line bg-navy-800/50 p-4">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-electric/20 text-sky"><Check className="size-3" strokeWidth={3} /></span>
          <span className="text-sm leading-relaxed text-ink/90">{it}</span>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/** Animated horizontal/vertical workflow diagram. */
export function WorkflowDiagram({ workflow }: { workflow: Workflow }) {
  return (
    <SpotlightCard tilt={false} className="p-6">
      <h3 className="font-semibold text-ink">{workflow.title}</h3>
      <Stagger className="relative mt-6 grid gap-4" gap={0.12}>
        <span aria-hidden className="absolute bottom-4 left-[15px] top-4 w-px bg-gradient-to-b from-sky via-electric to-transparent" />
        {workflow.steps.map((s, i) => (
          <StaggerItem key={s} className="relative flex items-center gap-4">
            <span className="relative z-10 grid size-8 shrink-0 place-items-center rounded-full border border-sky/60 bg-navy-900 text-xs font-bold text-sky shadow-[0_0_14px_-2px_rgba(69,163,255,0.8)]">{i + 1}</span>
            <span className="flex-1 rounded-xl border border-line bg-navy-900/50 px-4 py-3 text-sm text-ink/90">{s}</span>
          </StaggerItem>
        ))}
      </Stagger>
    </SpotlightCard>
  );
}

export function LinkCards({ items }: { items: { href: string; title: string; text?: string; icon: IconKey }[] }) {
  return (
    <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" gap={0.06}>
      {items.map((it) => (
        <StaggerItem key={it.href}>
          <Link href={it.href} className="group block h-full">
            <SpotlightCard className="flex h-full gap-4 p-5">
              <IconTile name={it.icon} size="sm" />
              <span className="flex-1">
                <span className="flex items-center justify-between gap-2 font-semibold text-ink">
                  {it.title}
                  <ArrowRight className="size-4 text-sky opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                </span>
                {it.text && <span className="mt-1 block text-sm leading-relaxed text-muted">{it.text}</span>}
              </span>
            </SpotlightCard>
          </Link>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function Pills({ items }: { items: string[] }) {
  return (
    <Stagger className="flex flex-wrap gap-2" gap={0.03}>
      {items.map((t) => (
        <StaggerItem key={t} className="rounded-full border border-line bg-navy-800/70 px-4 py-2 text-sm text-ink/90 transition-colors hover:border-sky/50">
          {t}
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/** Direct-answer block (AEO): a concise, self-contained answer to the page's main question. */
export function AnswerBlock({ q, a }: { q: string; a: string }) {
  return (
    <section aria-labelledby="quick-answer" className="container-x pt-4">
      <div className="rounded-3xl border border-sky/25 bg-gradient-to-br from-electric/10 to-navy-800/60 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky">Quick answer</p>
        <h2 id="quick-answer" className="mt-2 font-display text-xl font-semibold text-ink sm:text-2xl">{q}</h2>
        <p className="mt-3 max-w-4xl leading-relaxed text-ink/85">{a}</p>
      </div>
    </section>
  );
}
