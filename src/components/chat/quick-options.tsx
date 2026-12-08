"use client";

import { useState } from "react";
import { ArrowLeft, CalendarClock, ClipboardList, Package, ReceiptText, X } from "lucide-react";
import { servicePricing } from "@/content/service-pricing";
import { services } from "@/content/services";
import { site } from "@/config/site";

const title = (slug: string) => services.find((s) => s.slug === slug)?.title ?? slug.replace(/-/g, " ");
const money = (n: number) => `$${n.toLocaleString("en-US")}`;

const BRIEF = `Project details:
• Business / industry:
• What I want to automate:
• Tools I use now (CRM, email, calendar…):
• Budget range:
• Ideal start date:`;

/**
 * Quick actions above the chat composer.
 * Customer: pick a price package, book a call, request a quote, share a project brief.
 * Owner: one-tap replies with the booking and pricing links.
 */
export function QuickOptions({ role, onSend, onInsert }: { role: "customer" | "admin"; onSend: (text: string) => void; onInsert: (text: string) => void }) {
  const [panel, setPanel] = useState<null | "services" | string>(null);
  const booking = site.booking.googleBookingShortUrl || `${site.url}/book-a-call`;

  if (role === "admin") {
    const replies = [
      `Thanks for your message! I'll review and reply shortly. 🙏`,
      `You can book a free 30-minute call here: ${booking}`,
      `Here are our packages and starting prices: https://shahidex.com/pricing`,
      `Could you share a few details? Your tools, what you want to automate, and your timeline.`,
      `I'll send you a quote shortly. 👍`,
    ];
    return (
      <div className="flex gap-1.5 overflow-x-auto pb-2 [scrollbar-width:none]">
        {replies.map((r) => (
          <button key={r} type="button" onClick={() => onInsert(r)} className="shrink-0 rounded-full border border-line px-3 py-1 text-[11px] text-muted hover:border-sky hover:text-ink">
            {r.length > 34 ? `${r.slice(0, 32)}…` : r}
          </button>
        ))}
      </div>
    );
  }

  if (panel) {
    const slugs = Object.keys(servicePricing);
    return (
      <div className="mb-2 max-h-56 overflow-y-auto rounded-2xl border border-line bg-navy-900/80 p-2">
        <div className="mb-1.5 flex items-center justify-between px-1">
          {panel === "services" ? (
            <span className="text-xs font-semibold text-ink">Which service?</span>
          ) : (
            <button type="button" onClick={() => setPanel("services")} className="flex items-center gap-1 text-xs font-semibold text-sky">
              <ArrowLeft className="size-3.5" /> {title(panel)}
            </button>
          )}
          <button type="button" aria-label="Close" onClick={() => setPanel(null)} className="text-muted hover:text-ink"><X className="size-4" /></button>
        </div>
        {panel === "services" ? (
          <div className="grid gap-1">
            {slugs.map((s) => (
              <button key={s} type="button" onClick={() => setPanel(s)} className="flex items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs text-ink hover:bg-white/[0.06]">
                {title(s)} <span className="text-muted">from {money(Math.min(...servicePricing[s].map((p) => p.price)))}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="grid gap-1.5">
            {servicePricing[panel].map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => {
                  onSend(`📦 I'm interested in the ${p.name} package for ${title(panel)} — ${money(p.price)}${p.billing === "monthly" ? "/month" : " one-off"}, ${p.delivery}. Can we get started?`);
                  setPanel(null);
                }}
                className={`rounded-xl border px-3 py-2 text-left transition hover:border-sky ${p.popular ? "border-sky/50 bg-electric/10" : "border-line"}`}
              >
                <span className="flex items-center justify-between text-xs font-semibold text-ink">
                  {p.name} {p.popular && <span className="rounded-full bg-electric px-1.5 text-[9px] text-white">Popular</span>}
                  <span>{money(p.price)}{p.billing === "monthly" ? "/mo" : ""}</span>
                </span>
                <span className="mt-0.5 block text-[11px] text-muted">{p.bestFor} · {p.delivery}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  const chips = [
    { icon: Package, label: "Choose a package", run: () => setPanel("services") },
    { icon: CalendarClock, label: "Book a call", run: () => window.open(booking, "_blank", "noopener") },
    { icon: ReceiptText, label: "Request a quote", run: () => onSend("💬 Hi! I'd like a custom quote for my project.") },
    { icon: ClipboardList, label: "Share project details", run: () => onInsert(BRIEF) },
  ];
  return (
    <div className="flex gap-1.5 overflow-x-auto pb-2 [scrollbar-width:none]">
      {chips.map(({ icon: I, label, run }) => (
        <button key={label} type="button" onClick={run} className="flex shrink-0 items-center gap-1.5 rounded-full border border-sky/30 px-3 py-1 text-[11px] text-sky transition hover:bg-electric hover:text-white">
          <I className="size-3.5" /> {label}
        </button>
      ))}
    </div>
  );
}
