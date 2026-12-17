"use client";
import { track } from "@/lib/attribution";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CornerDownLeft, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { integrations } from "@/content/integrations";
import { servicePricing } from "@/content/service-pricing";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { solutions } from "@/content/solutions";
import { publishedArticles } from "@/content/articles";

type Item = { title: string; href: string; group: string; text?: string };

const index: Item[] = [
  ...services.map((s) => ({ title: s.title, href: `/services/${s.slug}`, group: "Services", text: s.short })),
  ...solutions.map((s) => ({ title: s.name, href: `/solutions/${s.slug}`, group: "Solutions", text: s.short })),
  ...industries.map((s) => ({ title: s.name, href: `/industries/${s.slug}`, group: "Industries", text: s.short })),
  ...integrations.map((x) => ({ title: x.name, href: `/integrations/${x.slug}`, group: "Platforms", text: x.short })),
  ...services.filter((s) => servicePricing[s.slug]).map((s) => ({ title: `${s.title} pricing`, href: `/services/${s.slug}#pricing`, group: "Pricing", text: servicePricing[s.slug].map((p) => `${p.name} $${p.price}`).join(" · ") })),
  ...publishedArticles().map((p) => ({ title: p.title, href: `/blog/${p.slug}`, group: "Articles", text: p.excerpt })),
  ...[
    ["Pricing", "/pricing"], ["About", "/about"], ["Case Studies", "/case-studies"], ["FAQ", "/faq"],
    ["Contact", "/contact"], ["Book a Discovery Call", "/book-a-call"],
  ].map(([title, href]) => ({ title, href, group: "Pages" })),
];

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- portal target only exists after hydration
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return index.filter((it) => it.group === "Services" || it.group === "Pages").slice(0, 10);
    return index
      .map((it) => {
        const title = it.title.toLowerCase(), body = `${it.text ?? ""} ${it.group}`.toLowerCase();
        let score = 0;
        for (const t of terms) {
          if (title.startsWith(t)) score += 6;
          else if (title.includes(t)) score += 4;
          else if (body.includes(t)) score += 1;
          else if (t.length > 3 && title.includes(t.slice(0, -1))) score += 2; // tolerate a trailing typo/plural
          else return { it, score: -1 };
        }
        return { it, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12)
      .map((x) => x.it);
  }, [q]);

  const go = (href: string) => {
    track("search", { search_term: q.trim().toLowerCase(), result_url: href, results: results.length });
    setOpen(false);
    setQ("");
    router.push(href);
  };

  return (
    <>
      <button
        onClick={() => { setOpen(true); track("search_open"); }}
        aria-label="Search the site"
        data-track="off"
        title="Search (Ctrl/⌘ K)"
        className="grid size-10 place-items-center rounded-full border border-line bg-navy-800/60 sm:size-11 text-muted transition hover:border-sky/60 hover:text-ink"
      >
        <Search className="size-4.5" />
      </button>
      {mounted && createPortal(
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[90] flex items-start justify-center bg-navy-950/80 px-4 pt-[10vh] backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Search"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: -20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-sky/30 bg-[#0a1830] shadow-2xl shadow-black/60"
            >
              <div className="flex items-center gap-3 border-b border-line px-5 focus-within:border-sky/50">
                <Search className="size-5 text-sky" />
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => {
                    setQ(e.target.value);
                    setActive(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
                    if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
                    if (e.key === "Enter" && results[active]) go(results[active].href);
                  }}
                  placeholder="Search services, industries, articles…"
                  aria-label="Search query"
                  className="search-input h-14 min-w-0 flex-1 bg-transparent text-base text-ink placeholder:text-muted/60"
                />
                <button onClick={() => setOpen(false)} aria-label="Close search" className="grid size-8 place-items-center rounded-lg text-muted hover:bg-navy-700 hover:text-ink">
                  <X className="size-4" />
                </button>
              </div>
              <ul className="max-h-[60vh] overflow-y-auto overscroll-contain p-2" role="listbox">
                {results.length === 0 && (
                  <li className="px-4 py-8 text-center text-sm text-muted">
                    No results for &ldquo;{q}&rdquo;.{" "}
                    <button onClick={() => go("/contact")} className="font-semibold text-sky hover:underline">Ask us directly →</button>
                  </li>
                )}
                {results.map((r, i) => (
                  <li key={r.href} role="option" aria-selected={i === active}>
                    <Link
                      href={r.href}
                      onClick={(e) => { e.preventDefault(); go(r.href); }}
                      onMouseEnter={() => setActive(i)}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${i === active ? "bg-electric/20" : ""}`}
                    >
                      <span className="w-20 shrink-0 text-[10px] font-semibold uppercase tracking-wider text-sky sm:w-24">{r.group}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-ink">{r.title}</span>
                        {r.text && <span className="block truncate text-xs text-muted">{r.text}</span>}
                      </span>
                      {i === active ? <CornerDownLeft className="size-4 text-sky" /> : <ArrowRight className="size-4 text-muted/50" />}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="hidden items-center justify-between border-t border-line px-5 py-2.5 text-[11px] text-muted sm:flex">
                <span>↑ ↓ to navigate · Enter to open · Esc to close</span>
                <span>Ctrl/⌘ K</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body,
      )}
    </>
  );
}
