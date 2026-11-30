"use client";

import { AnimatePresence, animate, motion, useInView } from "motion/react";
import { Check, Lock } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import type { PricingGroup } from "@/content/site-content";
import { isCheckout } from "@/lib/checkout";

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const c = animate(0, to, { duration: 1.1, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => (el.textContent = Math.round(v).toLocaleString("en-US")) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{to.toLocaleString("en-US")}</span>;
}

export function PricingTabs({ groups, currency, showPrices }: { groups: PricingGroup[]; currency: string; showPrices: boolean }) {
  const [active, setActive] = useState(groups[0].id);
  const group = groups.find((g) => g.id === active)!;
  const symbol = currency === "USD" ? "$" : currency === "GBP" ? "£" : currency === "EUR" ? "€" : `${currency} `;

  return (
    <div>
      <div role="tablist" aria-label="Service category" className="mx-auto flex w-fit flex-wrap justify-center gap-1 rounded-full border border-line bg-navy-800/70 p-1.5">
        {groups.map((g) => (
          <button
            key={g.id}
            role="tab"
            aria-selected={active === g.id}
            onClick={() => setActive(g.id)}
            className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${active === g.id ? "text-white" : "text-muted hover:text-ink"}`}
          >
            {active === g.id && <motion.span layoutId="price-tab" className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-electric to-sky" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
            <span className="relative">{g.title}</span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-center text-sm text-muted">{group.summary}</p>

      <AnimatePresence mode="wait">
        <motion.div key={active} role="tabpanel" initial="hidden" animate="show" exit={{ opacity: 0, y: 10 }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }} className="mt-10 grid gap-5 md:grid-cols-3">
          {group.packages.map((p) => (
            <motion.div
              key={p.name}
              variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
              className={`relative flex flex-col rounded-3xl border p-7 transition-transform duration-300 hover:-translate-y-1.5 ${p.highlight ? "border-sky/60 bg-gradient-to-b from-electric/25 to-navy-800 shadow-[0_30px_80px_-30px_rgba(40,123,255,0.9)]" : "border-line bg-navy-800/70"}`}
            >
              {p.highlight && <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-electric to-sky px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">Recommended start</span>}
              <h3 className="font-display text-lg font-semibold text-ink">{p.name}</h3>
              <p className="mt-4 flex items-baseline gap-1.5">
                {showPrices && p.price !== null && !p.customQuote ? (
                  <>
                    <span className="text-sm text-muted">From</span>
                    <span className="font-display text-4xl font-bold text-ink">{symbol}<CountUp to={p.price} /></span>
                  </>
                ) : (
                  <span className="font-display text-3xl font-bold text-ink">Custom quote</span>
                )}
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-sm text-ink/85">
                    <Check className="mt-0.5 size-4 shrink-0 text-sky" /> {f}
                  </li>
                ))}
              </ul>
              {isCheckout(p.checkoutUrl) ? (
                <div className="mt-8">
                  <a
                    href={p.checkoutUrl}
                    target="_blank"
                    rel="noopener"
                    data-checkout={`${group.id}-${p.name}`}
                    className={`group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all ${p.highlight ? "bg-gradient-to-r from-electric to-sky text-white shadow-[0_12px_40px_-12px_rgba(40,123,255,0.9)] hover:brightness-110" : "border border-line bg-white/5 text-ink hover:border-sky/60 hover:bg-white/10"}`}
                  >
                    Get started <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted">
                    <Lock className="size-3" /> Secure checkout via Contra ·{" "}
                    <a href="/book-a-call" className="underline decoration-line underline-offset-2 hover:text-ink">talk first</a>
                  </p>
                </div>
              ) : (
                <ButtonLink href="/book-a-call" variant={p.highlight ? "primary" : "secondary"} arrow className="mt-8 w-full">
                  Discuss this package
                </ButtonLink>
              )}
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
