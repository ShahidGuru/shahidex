"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, Minus, RotateCcw, Send, UserRound, X, Check } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/config/site";

type Msg = { role: "user" | "assistant"; content: string; form?: boolean };
const STORE = "shx-chat-v1";
const GREETING: Msg = { role: "assistant", content: "Hi! I'm the Shahidex assistant. What would you most like to improve in your business — handling enquiries, managing appointments, following up with customers, or something else?" };
const QUICK = ["We miss a lot of calls", "I need a CRM set up", "How much does it cost?", "Talk to a human"];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<"ai" | "fallback" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Restore session (sessionStorage only: cleared when the tab closes).
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORE);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate persisted chat
      if (raw) setMsgs(JSON.parse(raw));
    } catch {}
    const t = setTimeout(() => setTeaser(true), 6000);
    const openIt = () => {
      setOpen(true);
      setTeaser(false);
    };
    window.addEventListener("shx:open-chat", openIt);
    return () => {
      clearTimeout(t);
      window.removeEventListener("shx:open-chat", openIt);
    };
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORE, JSON.stringify(msgs.slice(-30)));
    } catch {}
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 250);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const send = useCallback(
    async (text: string) => {
      const content = text.trim().slice(0, 1200);
      if (!content || busy) return;
      setError(null);
      const next: Msg[] = [...msgs.filter((m) => !m.form), { role: "user", content }];
      setMsgs(next);
      setInput("");
      setBusy(true);
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: next.slice(-12).map(({ role, content }) => ({ role, content })) }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Something went wrong");
        setMode(data.mode);
        setMsgs((m) => [...m, { role: "assistant", content: data.reply }, ...(data.showLeadForm ? [{ role: "assistant" as const, content: "", form: true }] : [])]);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Connection problem. Please try again.");
      } finally {
        setBusy(false);
      }
    },
    [busy, msgs],
  );

  const restart = () => {
    setMsgs([GREETING]);
    setError(null);
    try {
      sessionStorage.removeItem(STORE);
    } catch {}
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <>
      {/* Launcher */}
      <div className="fixed bottom-5 right-5 z-50 flex items-end gap-3">
        <AnimatePresence>
          {teaser && !open && (
            <motion.button
              initial={{ opacity: 0, x: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.9 }}
              onClick={() => {
                setOpen(true);
                setTeaser(false);
              }}
              className="glass mb-2 hidden max-w-[230px] rounded-2xl rounded-br-sm px-4 py-3 text-left text-sm text-ink shadow-xl sm:block"
            >
              👋 Need help automating your business? Ask me anything.
              <span
                role="button"
                tabIndex={0}
                aria-label="Dismiss"
                onClick={(e) => {
                  e.stopPropagation();
                  setTeaser(false);
                }}
                onKeyDown={(e) => e.key === "Enter" && setTeaser(false)}
                className="absolute -left-2 -top-2 grid size-5 place-items-center rounded-full bg-navy-700 text-muted"
              >
                <X className="size-3" />
              </span>
            </motion.button>
          )}
        </AnimatePresence>
        <motion.button
          onClick={() => {
            setOpen((o) => !o);
            setTeaser(false);
          }}
          aria-label={open ? "Close chat" : "Open chat assistant"}
          aria-expanded={open}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="relative grid size-15 place-items-center rounded-full bg-gradient-to-br from-electric to-sky text-white shadow-[0_10px_40px_-6px_rgba(40,123,255,0.9)]"
        >
          {!open && <span className="absolute inset-0 animate-pulse-ring rounded-full bg-electric/60" />}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={open ? "x" : "c"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={`${site.name} assistant`}
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed inset-x-3 bottom-24 top-20 z-50 flex flex-col overflow-hidden rounded-3xl border border-sky/25 bg-navy-800/95 shadow-2xl shadow-black/60 backdrop-blur-xl sm:inset-x-auto sm:right-5 sm:top-auto sm:h-[600px] sm:max-h-[calc(100dvh-8rem)] sm:w-[390px]"
          >
            <div className="flex items-center gap-3 border-b border-line bg-gradient-to-r from-electric/25 to-transparent px-4 py-3.5">
              <span className="relative grid size-10 place-items-center rounded-full bg-navy-900 ring-1 ring-sky/40">
                <Image src={site.logo.mark} alt="" width={28} height={24} className="h-6 w-auto" />
                <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-navy-800 bg-success" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink">{site.name} Assistant</p>
                <p className="text-[11px] text-muted">{mode === "fallback" ? "Quick-answer mode" : "Typically replies instantly"}</p>
              </div>
              <button onClick={restart} aria-label="Restart conversation" title="Restart" className="grid size-8 place-items-center rounded-lg text-muted hover:bg-navy-700 hover:text-ink">
                <RotateCcw className="size-4" />
              </button>
              <button onClick={() => setOpen(false)} aria-label="Minimise chat" title="Minimise" className="grid size-8 place-items-center rounded-lg text-muted hover:bg-navy-700 hover:text-ink">
                <Minus className="size-4" />
              </button>
            </div>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
              {msgs.map((m, i) =>
                m.form ? (
                  <ChatLeadForm key={i} transcript={msgs} />
                ) : (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`w-fit max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.role === "user" ? "ml-auto rounded-br-sm bg-gradient-to-r from-electric to-sky text-white" : "rounded-bl-sm bg-navy-700 text-ink"}`}
                  >
                    {m.role === "assistant" ? <Linkified text={m.content} /> : m.content}
                  </motion.div>
                ),
              )}
              {busy && (
                <div className="flex w-fit gap-1 rounded-2xl rounded-bl-sm bg-navy-700 px-4 py-3" aria-label="Assistant is typing">
                  {[0, 1, 2].map((i) => (
                    <motion.span key={i} className="size-1.5 rounded-full bg-sky" animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }} />
                  ))}
                </div>
              )}
              {error && (
                <div role="alert" className="rounded-xl border border-danger/40 bg-danger/10 px-3 py-2 text-xs text-danger">
                  {error}{" "}
                  <button className="underline" onClick={() => send([...msgs].reverse().find((m) => m.role === "user")?.content ?? "")}>Retry</button>
                </div>
              )}
              {msgs.length <= 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {QUICK.map((q) => (
                    <button key={q} onClick={() => send(q)} className="rounded-full border border-sky/30 px-3 py-1.5 text-xs text-sky transition hover:bg-electric hover:text-white">
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={onSubmit} className="border-t border-line p-3">
              <div className="flex items-center gap-2 rounded-2xl border border-line bg-navy-900/70 px-3 focus-within:border-sky">
                <label htmlFor="chat-input" className="sr-only">Message</label>
                <input
                  id="chat-input"
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={1200}
                  placeholder="Type your message…"
                  autoComplete="off"
                  className="h-11 flex-1 bg-transparent text-sm text-ink placeholder:text-muted/60 focus:outline-none focus-visible:outline-none"
                />
                <button type="submit" disabled={!input.trim() || busy} aria-label="Send" className="grid size-8 place-items-center rounded-xl bg-electric text-white transition disabled:opacity-40">
                  <Send className="size-4" />
                </button>
              </div>
              <div className="mt-2 flex items-center justify-between gap-2 text-[10.5px] leading-snug text-muted/80">
                <span>
                  AI-assisted chat. Don&apos;t share sensitive information. <Link href="/privacy-policy" className="underline">Privacy</Link>
                </span>
                <Link href="/contact" className="flex shrink-0 items-center gap-1 text-sky hover:underline">
                  <UserRound className="size-3" /> Human
                </Link>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Turns site paths (/services/...#pricing) and https URLs in assistant replies into links. */
function Linkified({ text }: { text: string }) {
  const parts = text.split(/((?:https?:\/\/[^\s)]+)|(?:\/(?:services|solutions|industries|integrations|blog|pricing|contact|book-a-call|faq|about)[\w\-/#]*))/g);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          p.startsWith("http") ? (
            <a key={i} href={p} target="_blank" rel="noopener noreferrer" className="break-all text-sky underline underline-offset-2">{p.replace(/^https?:\/\//, "")}</a>
          ) : (
            <Link key={i} href={p} className="text-sky underline underline-offset-2">{p}</Link>
          )
        ) : (
          p
        ),
      )}
    </>
  );
}

/** Inline lead capture with explicit consent — submits to the same validated /api/leads endpoint. */
function ChatLeadForm({ transcript }: { transcript: Msg[] }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  // Set after mount (not at prerender) so the anti-spam timer measures real time on page.
  const started = useRef(0);
  useEffect(() => {
    started.current = Date.now();
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    const summary = transcript.filter((m) => m.role === "user" && !m.form).map((m) => `• ${m.content}`).join("\n").slice(0, 1500);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: f.get("name"),
          email: f.get("email"),
          company: f.get("company") || "",
          whatsapp: String(f.get("whatsapp") || "").trim(),
          preferred_contact: String(f.get("whatsapp") || "").trim() ? "whatsapp" : "email",
          project_description: `Chatbot conversation:\n${summary}`,
          source: "chatbot",
          landing_page: window.location.pathname,
          consent: f.get("consent") === "on",
          hp: f.get("hp") || "",
          started_at: started.current || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.code === "not_configured" ? `Online submissions aren't connected yet — please email ${data.fallbackEmail}.` : data.fields?.whatsapp?.[0] ?? data.error);
      setState("done");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  if (state === "done")
    return (
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center gap-3 rounded-2xl border border-success/40 bg-success/10 p-4 text-sm text-ink">
        <span className="grid size-8 place-items-center rounded-full bg-success text-navy-900"><Check className="size-4" strokeWidth={3} /></span>
        Thanks! The team will be in touch shortly.
      </motion.div>
    );

  return (
    <motion.form initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} onSubmit={submit} className="space-y-2 rounded-2xl border border-sky/30 bg-navy-900/60 p-4">
      <p className="text-xs font-semibold text-ink">Share your details and we&apos;ll get back to you</p>
      <input name="name" required minLength={2} placeholder="Your name" aria-label="Your name" className="h-10 w-full rounded-lg border border-line bg-navy-800 px-3 text-sm focus:border-sky focus:outline-none" />
      <input name="email" type="email" required placeholder="Business email" aria-label="Business email" className="h-10 w-full rounded-lg border border-line bg-navy-800 px-3 text-sm focus:border-sky focus:outline-none" />
      <input name="company" placeholder="Company (optional)" aria-label="Company" className="h-10 w-full rounded-lg border border-line bg-navy-800 px-3 text-sm focus:border-sky focus:outline-none" />
      <input name="whatsapp" type="tel" placeholder="WhatsApp with country code (optional)" aria-label="WhatsApp number" className="h-10 w-full rounded-lg border border-line bg-navy-800 px-3 text-sm focus:border-sky focus:outline-none" />
      <input name="hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className="flex items-start gap-2 text-[11px] leading-snug text-muted">
        <input type="checkbox" name="consent" required className="mt-0.5 accent-electric" />
        <span>
          I agree to be contacted about my enquiry and to the <Link href="/privacy-policy" className="underline">privacy policy</Link>.
        </span>
      </label>
      {state === "error" && <p role="alert" className="text-xs text-danger">{msg}</p>}
      <button disabled={state === "sending"} className="h-10 w-full rounded-lg bg-gradient-to-r from-electric to-sky text-sm font-semibold text-white disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Send to the team"}
      </button>
    </motion.form>
  );
}
