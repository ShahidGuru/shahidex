"use client";

import Link from "next/link";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowRight, Check, CircleAlert, ExternalLink, Sparkles, TrendingDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { industries } from "@/content/industries";
import { solutions } from "@/content/solutions";
import { Icon } from "@/components/ui/icon";

const ROTATE_MS = 7000;
const ease = [0.22, 1, 0.36, 1] as const;

export function IndustryExplorer() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [step, setStep] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-120px" });
  const ind = industries[active];
  const flow = ind.workflows[0];
  const related = solutions.filter((s) => ind.solutions.includes(s.slug)).slice(0, 3);

  // Auto-rotate while visible, until the visitor picks one.
  useEffect(() => {
    if (!auto || !inView) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % industries.length), ROTATE_MS);
    return () => clearTimeout(t);
  }, [active, auto, inView]);

  // Play the workflow steps one by one for each industry.
  useEffect(() => {
    if (!inView) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restart the step animation when the industry changes
    setStep(-1);
    const timers = flow.steps.map((_, i) => setTimeout(() => setStep(i), 700 + i * 900));
    return () => timers.forEach(clearTimeout);
  }, [active, inView, flow.steps]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <div ref={ref} className="mt-14 grid gap-6 lg:grid-cols-[320px_1fr]">
      {/* ── Industry list ── */}
      <div role="tablist" aria-label="Industries" aria-orientation="vertical" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
        {industries.map((it, i) => {
          const on = i === active;
          return (
            <button
              key={it.slug}
              role="tab"
              aria-selected={on}
              aria-controls="industry-panel"
              onClick={() => pick(i)}
              className={`group relative flex shrink-0 items-center gap-3 overflow-hidden rounded-2xl border px-4 py-3 text-left transition-colors duration-300 lg:w-full ${on ? "border-sky/50 text-white" : "border-line bg-navy-800/50 text-muted hover:border-sky/30 hover:text-ink"}`}
            >
              {on && (
                <motion.span layoutId="industry-active" className="absolute inset-0 -z-10 bg-gradient-to-r from-electric/35 via-electric/15 to-transparent" transition={{ type: "spring", stiffness: 300, damping: 30 }} />
              )}
              <span className={`grid size-10 shrink-0 place-items-center rounded-xl transition-all duration-300 ${on ? "bg-gradient-to-br from-sky to-electric text-white shadow-[0_0_20px_-2px_rgba(40,123,255,0.9)]" : "bg-navy-700 text-sky group-hover:scale-105"}`}>
                <Icon name={it.icon} className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block whitespace-nowrap text-sm font-semibold lg:whitespace-normal">{it.name}</span>
                <span className="hidden text-xs text-muted lg:line-clamp-1">{it.short}</span>
              </span>
              {on && auto && inView && (
                <motion.span key={`p-${active}`} className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-sky to-cyan" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: ROTATE_MS / 1000, ease: "linear" }} />
              )}
            </button>
          );
        })}
      </div>

      {/* ── Detail panel ── */}
      <div className="relative overflow-hidden rounded-[28px] p-px">
        <div aria-hidden className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-sky/60 via-line to-electric/40" />
        <div id="industry-panel" role="tabpanel" className="relative h-full overflow-hidden rounded-[27px] bg-gradient-to-br from-navy-800 via-navy-900 to-[#081a33] p-6 md:p-9">
          <div aria-hidden className="grid-bg absolute inset-0 opacity-50" />
          <motion.div aria-hidden className="absolute -right-24 -top-24 size-80 rounded-full bg-electric/25 blur-3xl" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 8, repeat: Infinity }} />

          <AnimatePresence mode="wait">
            <motion.div
              key={ind.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease }}
              className="relative"
            >
              {/* Header */}
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="max-w-xl">
                  <p className="inline-flex items-center gap-2 rounded-full border border-sky/30 bg-electric/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-sky">
                    <Sparkles className="size-3.5" /> Industry spotlight
                  </p>
                  <h3 className="mt-4 text-3xl font-bold text-ink md:text-4xl">{ind.name}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{ind.intro}</p>
                </div>
                {/* Emblem */}
                <div aria-hidden className="relative hidden size-36 shrink-0 place-items-center md:grid">
                  <span className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-sky/40" />
                  <span className="absolute inset-4 rounded-full border border-sky/20 [animation:spin_14s_linear_infinite_reverse]">
                    <span className="absolute -top-1 left-1/2 size-2 rounded-full bg-cyan shadow-[0_0_10px_3px_rgba(56,214,255,0.8)]" />
                  </span>
                  <span className="absolute inset-0 animate-pulse-ring rounded-full border border-sky/50" />
                  <motion.span
                    initial={{ scale: 0.5, rotate: -20, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.1 }}
                    className="grid size-20 place-items-center rounded-3xl bg-gradient-to-br from-sky via-electric to-[#1d3fbf] text-white shadow-[0_0_50px_-5px_rgba(40,123,255,1)]"
                  >
                    <Icon name={ind.icon} className="size-10" strokeWidth={1.6} />
                  </motion.span>
                </div>
              </div>

              {/* Research insight */}
              <motion.a
                href={ind.insight.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.12 }}
                className="group mt-7 flex items-start gap-4 rounded-2xl border border-cyan/25 bg-gradient-to-r from-cyan/10 via-electric/10 to-transparent p-4 transition hover:border-cyan/50"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-cyan/15 text-cyan"><TrendingDown className="size-5" /></span>
                <span>
                  <span className="block text-sm font-semibold leading-snug text-ink md:text-[0.95rem]">{ind.insight.stat}</span>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted group-hover:text-sky">
                    Source: {ind.insight.source} <ExternalLink className="size-3" />
                  </span>
                </span>
              </motion.a>

              {/* Body */}
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-line bg-navy-950/40 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300/90">Common challenges</p>
                  <ul className="mt-4 space-y-4">
                    {ind.problems.map((p, i) => (
                      <motion.li key={p.title} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.1 }} className="flex gap-3">
                        <CircleAlert className="mt-0.5 size-5 shrink-0 text-amber-300/80" />
                        <span>
                          <span className="block text-sm font-semibold text-ink">{p.title}</span>
                          <span className="block text-xs leading-relaxed text-muted">{p.text}</span>
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-sky/25 bg-electric/[0.07] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky">How we automate it · {flow.title}</p>
                  <ol className="relative mt-4 space-y-3">
                    <span aria-hidden className="absolute bottom-3 left-[13px] top-3 w-px bg-line" />
                    <motion.span aria-hidden className="absolute left-[13px] top-3 w-px origin-top bg-gradient-to-b from-sky to-cyan" animate={{ height: step < 0 ? 0 : `${(step / Math.max(1, flow.steps.length - 1)) * 88}%` }} transition={{ duration: 0.6 }} />
                    {flow.steps.map((s, i) => {
                      const on = i <= step;
                      return (
                        <li key={s} className="relative flex items-center gap-3">
                          <motion.span
                            animate={on ? { scale: [1, 1.25, 1], backgroundColor: "#287bff", borderColor: "#45a3ff" } : { scale: 1, backgroundColor: "#0d1d35", borderColor: "#213858" }}
                            transition={{ duration: 0.4 }}
                            className="relative z-10 grid size-7 shrink-0 place-items-center rounded-full border"
                          >
                            {on ? <Check className="size-3.5 text-white" strokeWidth={3} /> : <span className="text-[10px] font-bold text-muted">{i + 1}</span>}
                          </motion.span>
                          <span className={`text-sm transition-colors duration-300 ${on ? "text-ink" : "text-muted/70"}`}>{s}</span>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-6 flex flex-col gap-5 border-t border-line pt-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap gap-2">
                  {related.map((s) => (
                    <Link key={s.slug} href={`/solutions/${s.slug}`} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-navy-800/70 px-3 py-1.5 text-xs font-medium text-ink/90 transition hover:border-sky hover:text-white">
                      <Icon name={s.icon} className="size-3.5 text-sky" /> {s.name}
                    </Link>
                  ))}
                </div>
                <Link href={`/industries/${ind.slug}`} className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-electric to-sky px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(40,123,255,0.9)] transition hover:-translate-y-0.5">
                  Explore {ind.name.split(" ")[0]} automation
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
