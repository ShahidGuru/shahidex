"use client";

import Link from "next/link";
import { AnimatePresence, animate, motion, useInView, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, CalendarCheck, Clock3, FileCheck2, Globe2, Layers } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/* ───────── Honest facts band with count-up ───────── */
function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => (el.textContent = `${Math.round(v)}${suffix}`) });
    return () => c.stop();
  }, [inView, to, suffix]);
  return <span ref={ref}>{`${to}${suffix}`}</span>;
}

const facts = [
  { Icon: Clock3, value: 24, suffix: "/7", label: "AI assistant availability", text: "Your website answers enquiries day and night." },
  { Icon: Layers, value: 8, suffix: "", label: "Specialised services", text: "Automation, chatbots, agents and CRM." },
  { Icon: Globe2, value: 6, suffix: "+", label: "Priority markets", text: "US, UK, Canada, Australia, Germany, France — and worldwide." },
  { Icon: FileCheck2, value: 100, suffix: "%", label: "Documented handover", text: "Every workflow we build is documented." },
];

export function FactsBand() {
  return (
    <section aria-label="Shahidex at a glance" className="container-x py-16">
      <div className="relative overflow-hidden rounded-3xl border border-sky/20 bg-gradient-to-br from-electric/15 via-navy-800/80 to-navy-900 p-px">
        <div aria-hidden className="absolute -left-20 -top-20 size-72 rounded-full bg-electric/25 blur-3xl" />
        <div aria-hidden className="absolute -bottom-24 right-10 size-72 rounded-full bg-cyan/15 blur-3xl" />
        <div className="relative grid gap-px overflow-hidden rounded-3xl sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ Icon, value, suffix, label, text }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative bg-navy-900/60 p-7 transition-colors hover:bg-navy-800/80"
            >
              <Icon className="size-6 text-sky transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110" />
              <p className="mt-4 font-display text-4xl font-extrabold tracking-tight text-gradient md:text-5xl"><Count to={value} suffix={suffix} /></p>
              <p className="mt-2 text-sm font-semibold text-ink">{label}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── "What we automate" ribbons ───────── */
const rowA = ["Lead capture", "Appointment booking", "Quote follow-ups", "CRM updates", "Missed-call text back", "Review requests", "Client onboarding", "Invoice intake"];
const rowB = ["AI receptionist", "Website chatbot", "Lead scoring", "Team notifications", "Email triage", "Weekly reports", "Data entry", "Reminders"];

function Ribbon({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className="mask-fade-x overflow-hidden">
      <ul className={`flex w-max gap-4 py-2 hover:[animation-play-state:paused] ${reverse ? "[animation:marquee_46s_linear_infinite_reverse]" : "animate-marquee"}`}>
        {row.map((t, i) => (
          <li key={i} aria-hidden={i >= items.length} className="flex items-center gap-3 whitespace-nowrap rounded-full border border-line bg-navy-800/70 px-5 py-2.5 text-sm font-medium text-ink/90 transition-colors hover:border-sky/60 hover:text-white">
            <span className="size-1.5 rounded-full bg-gradient-to-r from-sky to-cyan shadow-[0_0_8px_2px_rgba(69,163,255,0.7)]" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AutomateRibbons() {
  return (
    <section aria-label="Things we automate" className="relative space-y-3 py-10">
      <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.22em] text-sky">What we automate</p>
      <Ribbon items={rowA} />
      <Ribbon items={rowB} reverse />
    </section>
  );
}

/* ───────── Cursor spotlight (desktop) ───────── */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`;
        el.style.opacity = "1";
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 -z-10 size-[600px] rounded-full opacity-0 transition-opacity duration-700 [background:radial-gradient(circle,rgba(40,123,255,0.09),transparent_60%)]"
    />
  );
}

/* ───────── Mobile sticky CTA ───────── */
export function MobileCta() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setShow(v > 700));
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 90 }}
          animate={{ y: 0 }}
          exit={{ y: 90 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-5 left-3 right-[88px] z-40 md:hidden"
        >
          <Link href="/book-a-call" className="flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-electric to-sky px-4 py-3.5 text-white shadow-[0_15px_40px_-10px_rgba(40,123,255,0.9)]">
            <span className="flex items-center gap-2.5 text-sm font-semibold"><CalendarCheck className="size-5" /> Book a Free Call</span>
            <ArrowRight className="size-4" />
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
