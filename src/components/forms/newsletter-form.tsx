"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, LoaderCircle, Send } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { track } from "@/lib/attribution";

export function NewsletterForm({ source = "website", compact = false }: { source?: string; compact?: boolean }) {
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: f.get("email"), source, hp: f.get("hp") || "" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setState("done");
      track("sign_up", { method: "newsletter", source });
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {state === "done" ? (
        <motion.p key="done" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-ink" role="status">
          <span className="grid size-6 place-items-center rounded-full bg-success text-navy-900"><Check className="size-3.5" strokeWidth={3} /></span>
          You&apos;re subscribed. Thanks!
        </motion.p>
      ) : (
        <motion.form key="form" exit={{ opacity: 0 }} onSubmit={submit} className="space-y-2" aria-label={`Newsletter form: ${source}`} data-form={`newsletter_${source}`}>
          <div className="flex gap-2">
            <label htmlFor={`${id}-email`} className="sr-only">Email address</label>
            <input
              id={`${id}-email`}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Your email address"
              className={`min-w-0 flex-1 rounded-xl border border-line bg-white/95 px-4 text-sm text-navy-900 placeholder:text-slate-500 focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/30 ${compact ? "h-11" : "h-12"}`}
            />
            <input name="hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <button
              disabled={state === "sending"}
              aria-label="Subscribe"
              className={`group grid shrink-0 place-items-center rounded-xl bg-gradient-to-br from-electric to-sky text-white shadow-[0_8px_24px_-8px_rgba(40,123,255,0.9)] transition hover:scale-105 disabled:opacity-60 ${compact ? "size-11" : "size-12"}`}
            >
              {state === "sending" ? <LoaderCircle className="size-4 animate-spin" /> : <Send className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
            </button>
          </div>
          <p className="text-[11px] leading-snug text-muted/80">Occasional automation tips. Unsubscribe any time.</p>
          {state === "error" && <p role="alert" className="text-xs text-danger">{msg}</p>}
        </motion.form>
      )}
    </AnimatePresence>
  );
}
