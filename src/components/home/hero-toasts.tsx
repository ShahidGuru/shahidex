"use client";

import { AnimatePresence, motion } from "motion/react";
import { CalendarCheck, ChartNoAxesCombined, MailCheck, UserPlus } from "lucide-react";
import { useEffect, useState } from "react";

/** Illustrative notifications showing the kind of work the systems do. */
const events = [
  { Icon: UserPlus, title: "New patient call captured", text: "Dental practice · after hours", color: "from-emerald-400 to-teal-500" },
  { Icon: CalendarCheck, title: "Consultation booked", text: "Law firm · Tue 10:00", color: "from-sky to-electric" },
  { Icon: ChartNoAxesCombined, title: "Lead replied in 40s", text: "Real estate · buyer enquiry", color: "from-violet-400 to-indigo-500" },
  { Icon: MailCheck, title: "Estimate follow-up sent", text: "HVAC · automatically", color: "from-amber-300 to-orange-500" },
];

export function HeroToasts() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % events.length), 2800);
    return () => clearInterval(t);
  }, []);
  const e = events[i];
  return (
    <div aria-hidden className="pointer-events-none absolute bottom-[26%] left-[2%] z-20 w-[min(260px,62%)] lg:bottom-[30%] lg:left-[-4%]">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 24, scale: 0.9, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -18, scale: 0.95, filter: "blur(4px)" }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="glass flex items-center gap-3 rounded-2xl p-3 pr-4 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.7)]"
        >
          <span className={`grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${e.color} text-white shadow-lg`}>
            <e.Icon className="size-5" />
          </span>
          <span className="min-w-0">
            <span className="flex items-center gap-1.5 text-[13px] font-semibold text-ink">
              {e.title}
              <span className="relative flex size-1.5"><span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-75" /><span className="relative inline-flex size-1.5 rounded-full bg-success" /></span>
            </span>
            <span className="block truncate text-[11px] text-muted">{e.text}</span>
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
