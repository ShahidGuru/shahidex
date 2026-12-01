"use client";

import { motion } from "motion/react";
import { Check, Clock } from "lucide-react";
import { useCallback, useState } from "react";
import { servicePricing, priceLabel } from "@/content/service-pricing";
import { OrderDialog, type OrderTarget } from "./order-dialog";

/** Package cards for one service, each with an "Order now" button that opens the order dialog. */
export function ServicePackages({ serviceSlug, serviceTitle }: { serviceSlug: string; serviceTitle: string }) {
  const pkgs = servicePricing[serviceSlug] ?? [];
  const [target, setTarget] = useState<OrderTarget | null>(null);
  const close = useCallback(() => setTarget(null), []);
  if (!pkgs.length) return null;
  return (
    <>
      <div className="grid gap-5 md:grid-cols-3">
        {pkgs.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.08 }}
            className={`relative flex flex-col rounded-3xl border p-7 ${p.popular ? "border-sky/60 bg-gradient-to-b from-electric/20 to-navy-800/80 shadow-[0_20px_60px_-25px_rgba(40,123,255,0.8)]" : "border-line bg-navy-800/60"}`}
          >
            {p.popular && <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-electric to-sky px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">Most popular</span>}
            <h3 className="text-lg font-bold">{p.name}</h3>
            <p className="mt-1 text-sm text-muted">{p.bestFor}</p>
            <p className="mt-5 flex items-baseline gap-1.5">
              <span className="text-xs text-muted">from</span>
              <span className="font-display text-4xl font-extrabold">{priceLabel(p).replace("/month", "")}</span>
              {p.billing === "monthly" && <span className="text-sm text-muted">/month</span>}
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-muted"><Clock className="size-3.5" /> {p.delivery}</p>
            <ul className="mt-6 flex-1 space-y-2.5">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-sm text-ink/85"><Check className="mt-0.5 size-4 shrink-0 text-sky" />{f}</li>
              ))}
            </ul>
            <button
              onClick={() => setTarget({ serviceSlug, serviceTitle, pkg: p })}
              className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all ${p.popular ? "bg-gradient-to-r from-electric to-sky text-white hover:brightness-110" : "border border-line bg-white/5 text-ink hover:border-sky/60 hover:bg-white/10"}`}
            >
              Order {p.name} →
            </button>
          </motion.div>
        ))}
      </div>
      <p className="mt-5 text-center text-xs text-muted">
        Starting prices in USD for the scope shown. After you order we confirm details and send an invoice via Contra. Third-party subscriptions (software, AI usage, hosting) are billed separately.
      </p>
      <OrderDialog target={target} onClose={close} />
    </>
  );
}
