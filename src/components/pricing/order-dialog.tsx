"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, Check, LoaderCircle, MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { countries, normalisePhone } from "@/lib/validation";
import { dialCodes, withDialCode } from "@/lib/dial-codes";
import { getAttribution, track } from "@/lib/attribution";
import { site } from "@/config/site";
import { priceLabel, type ServicePackage } from "@/content/service-pricing";
import { CodeField, useEmailVerification } from "@/components/forms/email-verification";

export type OrderTarget = { serviceSlug: string; serviceTitle: string; pkg: ServicePackage };
type Errors = Partial<Record<string, string>>;

const input =
  "h-11 w-full rounded-xl border bg-navy-900/70 px-4 text-sm text-ink placeholder:text-muted/50 transition-colors focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/20";

/** WhatsApp click-to-chat link to Shahidex with the order prefilled. */
export function orderWhatsAppUrl(t: OrderTarget, d: { ref?: string; name: string; email: string; company?: string; country?: string; notes?: string }) {
  const lines = [
    `Hello Shahidex, I'd like to order:`,
    `• ${t.serviceTitle} — ${t.pkg.name} (${priceLabel(t.pkg)})`,
    d.ref ? `• Order ref: ${d.ref}` : "",
    `• Name: ${d.name}`,
    `• Email: ${d.email}`,
    d.company ? `• Company: ${d.company}` : "",
    d.country ? `• Country: ${d.country}` : "",
    d.notes ? `• Notes: ${d.notes}` : "",
    `Please send the invoice. Thanks!`,
  ].filter(Boolean);
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function OrderDialog({ target, onClose }: { target: OrderTarget | null; onClose: () => void }) {
  const [v, setV] = useState({ full_name: "", email: "", whatsapp: "", country: "", company: "", notes: "", hp: "" });
  const [sendWa, setSendWa] = useState(true);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  const [ref, setRef] = useState("");
  const [waUrl, setWaUrl] = useState("");
  const started = useRef(0);
  const firstRef = useRef<HTMLInputElement>(null);
  const verify = useEmailVerification();

  useEffect(() => {
    if (!target) return;
    started.current = Date.now();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset the dialog each time a new package is chosen
    setStatus("idle");
    setErrors({});
    const t = setTimeout(() => firstRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    track("begin_checkout", { service: target.serviceSlug, package: target.pkg.name, value: target.pkg.price, currency: "USD" });
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [target, onClose]);

  if (!target) return null;
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((s) => ({ ...s, [k]: e.target.value }));
  const cls = (k: string) => `${input} ${errors[k] ? "border-danger" : "border-line"}`;
  const err = (k: string) =>
    errors[k] ? (
      <p id={`o-${k}-err`} className="mt-1 flex items-center gap-1 text-xs text-danger">
        <AlertCircle className="size-3.5" /> {errors[k]}
      </p>
    ) : null;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!target) return;
    const whatsapp = withDialCode(v.whatsapp, v.country);
    const errs: Errors = {};
    if (v.full_name.trim().length < 2) errs.full_name = "Please enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) errs.email = "Please enter a valid email";
    if (whatsapp && normalisePhone(whatsapp) === null) errs.whatsapp = "Include your country code, e.g. +44 7700 900123";
    if (!consent) errs.consent = "Please confirm you agree to be contacted";
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`o-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    // Email verification (only when enabled on the server): first click sends a code, second click submits.
    const step = await verify.ensure(v.email.trim());
    if (step !== "ready") {
      if (step === "error") { setMsg(verify.error || "Couldn't send the verification code."); setStatus("error"); }
      else setStatus("idle");
      return;
    }
    // Open the WhatsApp tab synchronously (inside the click) so pop-up blockers allow it; we point it at wa.me after saving.
    const waWindow = sendWa ? window.open("about:blank", "_blank") : null;
    setStatus("sending");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: v.full_name.trim(),
          email: v.email.trim(),
          whatsapp,
          country: v.country,
          company: v.company.trim(),
          notes: v.notes.trim(),
          service_slug: target.serviceSlug,
          package_name: target.pkg.name,
          consent,
          landing_page: window.location.pathname,
          attribution: Object.fromEntries(Object.entries(getAttribution()).filter(([, x]) => typeof x === "string")) as Record<string, string>,
          hp: v.hp,
          started_at: started.current || undefined,
          ...verify.payload(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.fields?.verify_code) verify.setError(data.fields.verify_code[0]);
        if (data.code === "verify_required") verify.reset();
        if (data.fields) setErrors(Object.fromEntries(Object.entries(data.fields as Record<string, string[]>).map(([k, m]) => [k, m[0]])));
        throw new Error(data.error || "Something went wrong.");
      }
      const url = orderWhatsAppUrl(target, { ref: data.ref, name: v.full_name.trim(), email: v.email.trim(), company: v.company.trim(), country: v.country, notes: v.notes.trim() });
      setRef(data.ref);
      setWaUrl(url);
      if (waWindow) waWindow.location.href = url;
      setStatus("done");
      track("purchase_request", { service: target.serviceSlug, package: target.pkg.name, value: target.pkg.price, currency: "USD" });
    } catch (e2) {
      waWindow?.close();
      setMsg(e2 instanceof Error ? e2.message : "Something went wrong.");
      setStatus("error");
    }
  }

  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 z-[80] flex items-end justify-center bg-navy-950/80 p-0 backdrop-blur-sm sm:items-center sm:p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-title"
          initial={{ y: 40, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 320, damping: 30 }}
          className="relative max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl border border-line bg-[#0a1830] p-6 shadow-2xl sm:max-w-lg sm:rounded-3xl sm:p-7"
        >
          <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-muted hover:bg-white/10 hover:text-ink">
            <X className="size-5" />
          </button>

          {status === "done" ? (
            <div className="py-4 text-center" role="status">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-success text-navy-950"><Check className="size-8" strokeWidth={3} /></span>
              <h2 id="order-title" className="mt-5 text-2xl font-bold">Order received!</h2>
              <p className="mt-1 text-sm text-muted">Reference <span className="font-semibold text-ink">{ref}</span></p>
              <p className="mx-auto mt-4 max-w-sm text-sm text-muted">
                We&apos;ll confirm the scope and send your invoice via Contra to <span className="text-ink">{v.email}</span> within one working day.
              </p>
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-[#062c16] hover:brightness-110">
                <MessageCircle className="size-4" /> {sendWa ? "Open WhatsApp again" : "Send details on WhatsApp"}
              </a>
              <button onClick={onClose} className="mt-3 block w-full text-sm text-muted hover:text-ink">Close</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate aria-label="Order form" data-form="order">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky">Order</p>
              <h2 id="order-title" className="mt-1 pr-8 text-xl font-bold">{target.serviceTitle} — {target.pkg.name}</h2>
              <p className="mt-1 text-sm text-muted">
                <span className="font-semibold text-ink">{priceLabel(target.pkg)}</span> · {target.pkg.delivery} · Invoice sent via Contra — no payment taken here.
              </p>

              <div className="mt-6 grid gap-4">
                <div>
                  <label htmlFor="o-full_name" className="mb-1 block text-sm font-medium">Full name <span className="text-sky">*</span></label>
                  <input ref={firstRef} id="o-full_name" value={v.full_name} onChange={set("full_name")} autoComplete="name" className={cls("full_name")} aria-invalid={!!errors.full_name || undefined} />
                  {err("full_name")}
                </div>
                <div>
                  <label htmlFor="o-email" className="mb-1 block text-sm font-medium">Email <span className="text-sky">*</span> <span className="text-xs font-normal text-muted">— your invoice is sent here</span></label>
                  <input id="o-email" type="email" value={v.email} onChange={set("email")} autoComplete="email" className={cls("email")} aria-invalid={!!errors.email || undefined} />
                  {err("email")}
                </div>
                <div className="grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
                  <div>
                    <label htmlFor="o-country" className="mb-1 block text-sm font-medium">Country</label>
                    <select id="o-country" value={v.country} onChange={set("country")} className={cls("country")}>
                      <option value="">Select…</option>
                      {countries.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="o-whatsapp" className="mb-1 block text-sm font-medium">WhatsApp number</label>
                    <div className="relative">
                      <MessageCircle className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#25D366]" aria-hidden />
                      <input id="o-whatsapp" type="tel" value={v.whatsapp} onChange={set("whatsapp")} autoComplete="tel" placeholder={dialCodes[v.country] ? `${dialCodes[v.country]} …` : "+44 7700 900123"} className={`${cls("whatsapp")} pl-10`} aria-invalid={!!errors.whatsapp || undefined} />
                    </div>
                    {err("whatsapp")}
                  </div>
                </div>
                <div>
                  <label htmlFor="o-company" className="mb-1 block text-sm font-medium">Company <span className="text-xs font-normal text-muted">(optional)</span></label>
                  <input id="o-company" value={v.company} onChange={set("company")} autoComplete="organization" className={cls("company")} />
                </div>
                <div>
                  <label htmlFor="o-notes" className="mb-1 block text-sm font-medium">Anything we should know? <span className="text-xs font-normal text-muted">(optional)</span></label>
                  <textarea id="o-notes" value={v.notes} onChange={set("notes")} rows={3} maxLength={2000} placeholder="Tools you use, deadlines, links…" className={`${cls("notes")} h-auto py-2.5`} />
                </div>
                <div className="absolute -left-[9999px]" aria-hidden>
                  <input tabIndex={-1} autoComplete="off" value={v.hp} onChange={set("hp")} />
                </div>
                <label className="flex items-start gap-3 rounded-xl border border-[#25D366]/30 bg-[#25D366]/5 p-3 text-sm text-ink/90">
                  <input type="checkbox" checked={sendWa} onChange={(e) => setSendWa(e.target.checked)} className="mt-0.5 size-4 accent-[#25D366]" />
                  <span><b>Also send my order on WhatsApp</b> — opens WhatsApp with your order details ready to send to Shahidex.</span>
                </label>
                <label className="flex items-start gap-3 text-sm text-muted">
                  <input id="o-consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 size-4 accent-electric" aria-invalid={!!errors.consent || undefined} />
                  <span>I agree to be contacted about this order by email and WhatsApp, and accept the <Link href="/privacy-policy" className="text-sky underline">privacy policy</Link>. <span className="text-sky">*</span></span>
                </label>
                {err("consent")}
                <CodeField v={verify} idPrefix="o-" />
              </div>

              {status === "error" && (
                <div role="alert" className="mt-4 flex items-start gap-2 rounded-xl border border-danger/40 bg-danger/10 p-3 text-sm text-danger">
                  <AlertCircle className="mt-0.5 size-4 shrink-0" /> {msg}
                </div>
              )}
              <Button type="submit" size="lg" disabled={status === "sending" || verify.sending} arrow={status !== "sending" && !verify.sending} className="mt-6 w-full">
                {status === "sending" || verify.sending ? <><LoaderCircle className="size-4 animate-spin" /> {verify.sending ? "Sending code…" : "Sending…"}</> : verify.awaitingCode ? "Verify & submit order" : "Submit order"}
              </Button>
              <p className="mt-3 text-center text-xs text-muted">One click: we receive your order by email{sendWa ? " and WhatsApp" : ""}. Reply within one working day.</p>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
