"use client";
import { track } from "@/lib/attribution";

import { motion } from "motion/react";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import type { FAQ } from "@/content/types";

export function Accordion({ items }: { items: FAQ[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="space-y-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`rounded-2xl border transition-colors duration-300 ${isOpen ? "border-sky/40 bg-navy-700/80" : "border-line bg-navy-800/50 hover:border-sky/25"}`}>
            <h3>
              <button
                id={`${id}-b${i}`}
                aria-controls={`${id}-p${i}`}
                aria-expanded={isOpen}
                onClick={() => { if (!isOpen) track("faq_open", { question: f.q }); setOpen(isOpen ? null : i); }}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[0.95rem] font-semibold text-ink"
              >
                {f.q}
                <motion.span animate={{ rotate: isOpen ? 135 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className={`grid size-7 shrink-0 place-items-center rounded-full ${isOpen ? "bg-electric text-white" : "bg-navy-700 text-sky"}`}>
                  <Plus className="size-4" />
                </motion.span>
              </button>
            </h3>
            {/* Answers are always in the HTML (for readers without JS and for search engines); closed ones collapse with CSS. */}
            <div
              id={`${id}-p${i}`}
              role="region"
              aria-labelledby={`${id}-b${i}`}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
