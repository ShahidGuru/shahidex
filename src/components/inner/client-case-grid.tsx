import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { clientCaseStudies } from "@/content/client-case-studies";
import { Icon } from "@/components/ui/icon";
import { SpotlightCard, Stagger, StaggerItem } from "@/components/ui/motion";

export function ClientCaseGrid() {
  return (
    <Stagger className="grid gap-5 md:grid-cols-3">
      {clientCaseStudies.map((c) => (
        <StaggerItem key={c.slug}>
          <Link href={`/case-studies/${c.slug}`} className="group block h-full">
            <SpotlightCard className="flex h-full flex-col p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-electric/15 text-sky"><Icon name={c.icon} className="size-5" /></span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/40 bg-emerald-300/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-200">
                  <BadgeCheck className="size-3" aria-hidden /> Client work
                </span>
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-sky">{c.category}</p>
              <h3 className="mt-1 text-lg font-semibold text-ink group-hover:text-sky">{c.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{c.summary}</p>
              <p className="mt-4 text-xs text-muted">{c.client} · {c.platform} · {c.period}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-sky">
                Read case study <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </SpotlightCard>
          </Link>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
