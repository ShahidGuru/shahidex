"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { budgetRanges, countries } from "@/lib/validation";
import { services } from "@/content/services";
import { getAttribution, track } from "@/lib/attribution";

type Errors = Partial<Record<string, string>>;

const field =
  "h-12 w-full rounded-xl border bg-navy-900/60 px-4 text-sm text-ink placeholder:text-muted/50 transition-colors focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/20";

function Field({ id, label, error, required, children }: { id: string; label: string; error?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label} {required ? <span className="text-sky" aria-hidden>*</span> : <span className="text-xs text-muted">(optional)</span>}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p id={`${id}-err`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 flex items-center gap-1 text-xs text-danger">
            <AlertCircle className="size-3.5" /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ContactForm({ source = "contact_form", defaultService = "" }: { source?: "contact_form" | "automation_audit" | "discovery_booking"; defaultService?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  // Set after mount (not at prerender) so the anti-spam timer measures real time on page.
  const started = useRef(0);
  useEffect(() => {
    started.current = Date.now();
  }, []);

  const cls = (k: string) => `${field} ${errors[k] ? "border-danger" : "border-line"}`;
  const aria = (k: string) => ({ "aria-invalid": Boolean(errors[k]) || undefined, "aria-describedby": errors[k] ? `${k}-err` : undefined });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();

    // Client-side checks for fast feedback; the server re-validates everything.
    const errs: Errors = {};
    if (get("full_name").length < 2) errs.full_name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(get("email"))) errs.email = "Please enter a valid email";
    if (!fd.get("consent")) errs.consent = "Please confirm you agree to be contacted";
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }

    const utm = new URLSearchParams(window.location.search);
    const first = getAttribution();
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: get("full_name"),
          email: get("email"),
          company: get("company"),
          website: get("website"),
          country: get("country"),
          service_interest: get("service_interest"),
          budget_range: get("budget_range"),
          project_description: get("project_description"),
          source,
          landing_page: window.location.pathname,
          utm_source: first.utm_source ?? utm.get("utm_source") ?? undefined,
          utm_medium: first.utm_medium ?? utm.get("utm_medium") ?? undefined,
          utm_campaign: first.utm_campaign ?? utm.get("utm_campaign") ?? undefined,
          utm_term: first.utm_term ?? utm.get("utm_term") ?? undefined,
          utm_content: first.utm_content ?? utm.get("utm_content") ?? undefined,
          first_landing_page: first.first_landing_page,
          referrer: first.referrer,
          current_tools: get("current_tools"),
          consent: fd.get("consent") === "on",
          marketing_consent: fd.get("marketing") === "on",
          hp: get("hp"),
          started_at: started.current || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.fields) setErrors(Object.fromEntries(Object.entries(data.fields as Record<string, string[]>).map(([k, v]) => [k, v[0]])));
        throw new Error(data.code === "not_configured" ? `Online submissions aren't connected yet. Please email us at ${data.fallbackEmail}.` : data.error || "Something went wrong.");
      }
      setStatus("done");
      track("generate_lead", { form: source, service: get("service_interest") || undefined, country: get("country") || undefined });
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="grid place-items-center rounded-3xl border border-success/30 bg-success/5 px-6 py-16 text-center" role="status">
        <div className="relative grid size-20 place-items-center">
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-success/40" />
          <span className="relative grid size-20 place-items-center rounded-full bg-success">
            <svg viewBox="0 0 24 24" className="size-10" fill="none" stroke="#06281d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.2 }} />
            </svg>
          </span>
        </div>
        <h2 className="mt-6 text-2xl font-bold">Thank you — we&apos;ve got it!</h2>
        <p className="mt-2 max-w-md text-muted">We&apos;ll review your enquiry and reply within one business day.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 md:grid-cols-2">
      <Field id="full_name" label="Full name" required error={errors.full_name}>
        <input id="full_name" name="full_name" autoComplete="name" className={cls("full_name")} {...aria("full_name")} />
      </Field>
      <Field id="email" label="Business email" required error={errors.email}>
        <input id="email" name="email" type="email" autoComplete="email" className={cls("email")} {...aria("email")} />
      </Field>
      <Field id="company" label="Company" error={errors.company}>
        <input id="company" name="company" autoComplete="organization" className={cls("company")} />
      </Field>
      <Field id="website" label="Website" error={errors.website}>
        <input id="website" name="website" inputMode="url" placeholder="example.com" className={cls("website")} {...aria("website")} />
      </Field>
      <Field id="country" label="Country" error={errors.country}>
        <select id="country" name="country" className={cls("country")} defaultValue="">
          <option value="">Select…</option>
          {countries.map((c) => <option key={c}>{c}</option>)}
        </select>
      </Field>
      <Field id="service_interest" label="Service required" error={errors.service_interest}>
        <select id="service_interest" name="service_interest" className={cls("service_interest")} defaultValue={defaultService}>
          <option value="">Select…</option>
          {services.map((s) => <option key={s.slug}>{s.title}</option>)}
          <option>Not sure yet</option>
        </select>
      </Field>
      <Field id="budget_range" label="Budget range" error={errors.budget_range}>
        <select id="budget_range" name="budget_range" className={cls("budget_range")} defaultValue="">
          <option value="">Select…</option>
          {budgetRanges.map((b) => <option key={b}>{b}</option>)}
        </select>
      </Field>
      <div className="md:col-span-2">
        <Field id="current_tools" label="Current tools (optional)" error={errors.current_tools}>
          <input id="current_tools" name="current_tools" maxLength={500} placeholder="e.g. HubSpot, Gmail, Calendly, QuickBooks" className={cls("current_tools")} />
        </Field>
      </div>
      <div className="md:col-span-2">
        <Field id="project_description" label="Business challenge" error={errors.project_description}>
          <textarea id="project_description" name="project_description" rows={5} maxLength={4000} placeholder="What takes too much time today, or what would you like to automate?" className={`${cls("project_description")} h-auto py-3`} />
        </Field>
      </div>
      {/* Honeypot — hidden from people, tempting to bots */}
      <div className="absolute -left-[9999px]" aria-hidden>
        <label>Leave empty<input name="hp" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="space-y-3 md:col-span-2">
        <label className="flex items-start gap-3 text-sm text-muted">
          <input id="consent" type="checkbox" name="consent" className="mt-1 size-4 accent-electric" {...aria("consent")} />
          <span>I agree to be contacted about this enquiry and accept the <Link href="/privacy-policy" className="text-sky underline">privacy policy</Link>. <span className="text-sky">*</span></span>
        </label>
        {errors.consent && <p id="consent-err" className="flex items-center gap-1 text-xs text-danger"><AlertCircle className="size-3.5" /> {errors.consent}</p>}
        <label className="flex items-start gap-3 text-sm text-muted">
          <input type="checkbox" name="marketing" className="mt-1 size-4 accent-electric" />
          <span>Send me occasional automation tips and updates. You can unsubscribe any time.</span>
        </label>
      </div>
      {status === "error" && (
        <div role="alert" className="flex items-start gap-2 rounded-xl border border-danger/40 bg-danger/10 p-4 text-sm text-danger md:col-span-2">
          <AlertCircle className="mt-0.5 size-4 shrink-0" /> {message}
        </div>
      )}
      <div className="md:col-span-2">
        <Button type="submit" size="lg" disabled={status === "sending"} arrow={status !== "sending"} className="w-full md:w-auto">
          {status === "sending" ? <><LoaderCircle className="size-4 animate-spin" /> Sending…</> : "Send enquiry"}
        </Button>
      </div>
    </form>
  );
}
