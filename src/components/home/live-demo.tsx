"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView } from "motion/react";
import { CalendarCheck, Check, CircleDollarSign, MessageCircleQuestion, Sparkles } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";

type Msg = { who: "bot" | "user"; text: string };
type Scenario = {
  id: string;
  label: string;
  Icon: typeof CalendarCheck;
  script: Msg[];
  pipeline: string[];
  done: { title: string; text: string };
};

const scenarios: Scenario[] = [
  {
    id: "book",
    label: "Book an Appointment",
    Icon: CalendarCheck,
    script: [
      { who: "user", text: "I'd like to book a boiler service." },
      { who: "bot", text: "Happy to help! Is this for a home or a business address?" },
      { who: "user", text: "Home — in Leeds." },
      { who: "bot", text: "Thanks. I can see Tue 10:00 or Wed 14:30 available. Which suits you?" },
      { who: "user", text: "Tuesday at 10 works." },
    ],
    pipeline: ["Lead captured", "CRM record created", "Calendar event added", "Confirmation sent"],
    done: { title: "Appointment Booked!", text: "Tue · 10:00 — confirmation sent." },
  },
  {
    id: "learn",
    label: "Learn About Services",
    Icon: MessageCircleQuestion,
    script: [
      { who: "user", text: "We miss a lot of calls. Can you help?" },
      { who: "bot", text: "Yes — an AI receptionist can answer approved questions, collect caller details and alert your team." },
      { who: "user", text: "Does it work after hours?" },
      { who: "bot", text: "It does. Urgent requests can be escalated to whoever is on call. Want me to arrange a quick call?" },
    ],
    pipeline: ["Answered from approved content", "Business need identified", "Service recommended", "Team notified"],
    done: { title: "Visitor Qualified", text: "Interest: AI Receptionist" },
  },
  {
    id: "quote",
    label: "Get a Quote",
    Icon: CircleDollarSign,
    script: [
      { who: "user", text: "Can I get a quote for CRM automation?" },
      { who: "bot", text: "Of course. What kind of business do you run, and which CRM do you use today?" },
      { who: "user", text: "HVAC company, 8 technicians, using spreadsheets." },
      { who: "bot", text: "Got it. I'll send this to our team — they'll reply with a tailored estimate within one business day." },
    ],
    pipeline: ["Requirements collected", "Lead scored (rules-based)", "Deal created in pipeline", "Sales rep assigned"],
    done: { title: "Quote Request Sent", text: "A specialist will follow up." },
  },
];

const Typing = () => (
  <div className="flex w-fit gap-1 rounded-2xl rounded-bl-sm bg-navy-700 px-4 py-3">
    {[0, 1, 2].map((i) => (
      <motion.span key={i} className="size-1.5 rounded-full bg-sky" animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }} />
    ))}
  </div>
);

export function LiveDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-120px" });
  const [active, setActive] = useState<Scenario | null>(null);
  const [shown, setShown] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [step, setStep] = useState(-1);
  const [done, setDone] = useState(false);
  const [auto, setAuto] = useState(true);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const chatRef = useRef<HTMLDivElement>(null);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const run = useCallback((s: Scenario) => {
    clear();
    setActive(s);
    setShown([]);
    setStep(-1);
    setDone(false);
    let t = 400;
    const at = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));
    s.script.forEach((m, idx) => {
      if (m.who === "bot") {
        at(t, () => setTyping(true));
        t += 1100;
      }
      at(t, () => {
        setTyping(false);
        setShown((prev) => [...prev, m]);
        // advance pipeline roughly in step with the conversation
        setStep(Math.min(s.pipeline.length - 2, Math.floor(((idx + 1) / s.script.length) * (s.pipeline.length - 1))));
      });
      t += m.who === "user" ? 900 : 1300;
    });
    at(t, () => setStep(s.pipeline.length - 1));
    at(t + 500, () => setDone(true));
  }, []);

  // Autoplay through scenarios while in view.
  useEffect(() => {
    if (!inView || !auto) return;
    let i = scenarios.findIndex((s) => s.id === active?.id);
    const next = () => {
      i = (i + 1) % scenarios.length;
      run(scenarios[i]);
    };
    if (!active) next();
    const loop = setInterval(next, 12500);
    return () => clearInterval(loop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, auto, run]);

  useEffect(() => () => clear(), []);
  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: "smooth" });
  }, [shown, typing]);

  const pick = (s: Scenario) => {
    setAuto(false);
    run(s);
  };

  return (
    <section id="demo" className="relative scroll-mt-24 overflow-hidden py-24">
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-electric/25 via-navy-800 to-navy-900" />
      <div aria-hidden className="grid-bg absolute inset-0 -z-10 opacity-60" />
      <motion.div aria-hidden className="absolute -right-32 top-0 -z-10 size-[520px] rounded-full bg-sky/20 blur-[120px]" animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 10, repeat: Infinity }} />

      <div ref={ref} className="container-x grid items-center gap-14 lg:grid-cols-[0.9fr_1.3fr]">
        <div>
          <span className="inline-flex rounded-full bg-electric px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">See it in action</span>
          <h2 className="mt-5 text-balance text-3xl font-bold leading-tight md:text-5xl">
            Experience the Power of <span className="text-gradient">AI Automation</span>
          </h2>
          <p className="mt-5 max-w-md text-lg text-muted">
            Watch how {site.name} can capture leads, answer questions and book appointments automatically — then try the real assistant yourself.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" arrow onClick={() => window.dispatchEvent(new Event("shx:open-chat"))}>
              Try the Live Assistant
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted/70">The conversation on the right is a simulated example.</p>
        </div>

        <div className="relative grid gap-5 md:grid-cols-[1.25fr_1fr] md:items-center">
          {/* Chat window */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="glass relative overflow-hidden rounded-3xl p-5 shadow-[0_30px_80px_-30px_rgba(40,123,255,0.7)]">
            <div className="flex items-center gap-3 border-b border-line pb-4">
              <span className="relative grid size-10 place-items-center rounded-full bg-navy-900 ring-1 ring-sky/40">
                <Image src={site.logo.mark} alt="" width={28} height={24} className="h-6 w-auto" />
                <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-navy-800 bg-success" />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{site.name} Assistant</p>
                <p className="text-xs text-success">Online</p>
              </div>
              <span className="ml-auto rounded-full border border-line px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted">Demo</span>
            </div>

            <div ref={chatRef} className="h-[300px] space-y-3 overflow-y-auto py-4 pr-1 [scrollbar-width:none]" aria-live="polite">
              <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-navy-700 px-4 py-2.5 text-sm text-ink">Hi! How can I help you today?</div>
              <AnimatePresence initial={false}>
                {shown.map((m, i) => (
                  <motion.div
                    key={`${active?.id}-${i}`}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={`w-fit max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${m.who === "user" ? "ml-auto rounded-br-sm bg-gradient-to-r from-electric to-sky text-white" : "rounded-bl-sm bg-navy-700 text-ink"}`}
                  >
                    {m.text}
                  </motion.div>
                ))}
              </AnimatePresence>
              {typing && <Typing />}
            </div>

            <div className="grid gap-2 border-t border-line pt-4">
              {scenarios.map((s) => (
                <button
                  key={s.id}
                  onClick={() => pick(s)}
                  className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-all ${active?.id === s.id ? "border-sky bg-electric/20 text-ink" : "border-line bg-navy-900/40 text-muted hover:border-sky/50 hover:text-ink"}`}
                >
                  <s.Icon className="size-4 text-sky" />
                  {s.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Automation pipeline + result */}
          <div className="relative space-y-4">
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15 }} className="glass rounded-3xl p-5">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sky">
                <Sparkles className="size-3.5" /> Automation running
              </p>
              <ol className="relative mt-4 space-y-3">
                <span aria-hidden className="absolute bottom-3 left-[13px] top-3 w-px bg-line" />
                <motion.span aria-hidden className="absolute left-[13px] top-3 w-px origin-top bg-gradient-to-b from-sky to-cyan" animate={{ height: active ? `${Math.max(0, step) * 33}%` : 0 }} transition={{ duration: 0.6 }} />
                {(active ?? scenarios[0]).pipeline.map((p, i) => {
                  const on = i <= step;
                  return (
                    <li key={p} className="relative flex items-center gap-3">
                      <motion.span
                        animate={on ? { scale: [1, 1.3, 1], backgroundColor: "#287bff", borderColor: "#45a3ff" } : { scale: 1, backgroundColor: "#0d1d35", borderColor: "#213858" }}
                        transition={{ duration: 0.4 }}
                        className="relative z-10 grid size-7 place-items-center rounded-full border"
                      >
                        {on ? <Check className="size-3.5 text-white" strokeWidth={3} /> : <span className="size-1.5 rounded-full bg-muted/50" />}
                      </motion.span>
                      <span className={`text-sm transition-colors ${on ? "text-ink" : "text-muted/70"}`}>{p}</span>
                    </li>
                  );
                })}
              </ol>
            </motion.div>

            <AnimatePresence mode="wait">
              {done && active && (
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="glass rounded-3xl p-6 text-center shadow-[0_0_60px_-10px_rgba(52,211,153,0.35)]"
                >
                  <div className="relative mx-auto grid size-14 place-items-center">
                    <span className="absolute inset-0 animate-pulse-ring rounded-full bg-success/40" />
                    <span className="relative grid size-14 place-items-center rounded-full bg-success">
                      <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="#06281d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.2 }} />
                      </svg>
                    </span>
                  </div>
                  <p className="mt-4 font-display text-lg font-semibold text-ink">{active.done.title}</p>
                  <p className="mt-1 text-sm text-muted">{active.done.text}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
