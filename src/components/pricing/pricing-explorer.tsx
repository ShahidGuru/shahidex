"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { ServicePackages } from "./service-packages";
import type { IconKey } from "@/content/types";

type Svc = { slug: string; title: string; icon: IconKey; pillar: string };
const groups = [
  { id: "automation", title: "AI Automation" },
  { id: "chatbots", title: "AI Chatbots & Agents" },
  { id: "crm", title: "CRM & Sales" },
  { id: "software", title: "Software setup" },
  { id: "education", title: "Education" },
  { id: "web", title: "Other services" },
];

/** Service picker + packages. Deep-link with /pricing#seo-services. */
export function PricingExplorer({ services }: { services: Svc[] }) {
  const [active, setActive] = useState(services[0]?.slug ?? "");
  useEffect(() => {
    const fromHash = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      if (services.some((s) => s.slug === h)) setActive(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [services]);
  const pick = (slug: string) => {
    setActive(slug);
    history.replaceState(null, "", `#${slug}`);
  };
  const current = services.find((s) => s.slug === active);
  return (
    <div>
      <div className="grid gap-4 rounded-3xl border border-line bg-navy-800/40 p-4 md:grid-cols-2 xl:grid-cols-3">
        {groups.map((g) => (
          <div key={g.id}>
            <p className="px-2 pb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky/80">{g.title}</p>
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={g.title}>
              {services.filter((s) => s.pillar === g.id).map((s) => (
                <button
                  key={s.slug}
                  role="tab"
                  aria-selected={active === s.slug}
                  onClick={() => pick(s.slug)}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${active === s.slug ? "text-white" : "text-muted hover:text-ink"}`}
                >
                  {active === s.slug && <motion.span layoutId="price-pill" className="absolute inset-0 -z-10 rounded-full bg-electric" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                  <Icon name={s.icon} className="size-3.5" /> {s.title}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {current && (
          <motion.div key={current.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="mt-10">
            <h2 className="mb-6 text-center font-display text-2xl font-bold sm:text-3xl">{current.title} packages</h2>
            <ServicePackages serviceSlug={current.slug} serviceTitle={current.title} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
