"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, ArrowLeft, Check, LoaderCircle, Mail, MessageCircle, Phone } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { budgetRanges, companySizes, countries, normalisePhone, timelines } from "@/lib/validation";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { getAttribution, track } from "@/lib/attribution";
import { dialCodes, withDialCode } from "@/lib/dial-codes";
import { CodeField, useEmailVerification } from "./email-verification";

type Errors = Partial<Record<string, string>>;
type Method = "email" | "phone" | "whatsapp";


const toolOptions = ["HubSpot", "GoHighLevel", "Salesforce", "Zoho CRM", "Pipedrive", "Gmail / Google Workspace", "Outlook / Microsoft 365", "Calendly", "Shopify", "WordPress", "QuickBooks", "Xero", "Zapier", "Make", "n8n", "Slack", "WhatsApp Business", "Spreadsheets"];

const field =
  "h-12 w-full rounded-xl border bg-navy-900/60 px-4 text-sm text-ink placeholder:text-muted/50 transition-colors focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/20";

const steps = [
  { title: "About you", text: "How can we reach you?" },
  { title: "Your business", text: "A little context helps us prepare." },
  { title: "Your project", text: "What would you like to achieve?" },
];

function Field({ id, label, error, required, hint, children }: { id: string; label: string; error?: string; required?: boolean; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label} {required ? <span className="text-sky" aria-hidden>*</span> : <span className="text-xs font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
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

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${on ? "border-sky bg-electric/20 text-ink" : "border-line text-muted hover:border-sky/50 hover:text-ink"}`}
    >
      {on && <Check className="size-3.5 text-sky" />}
      {children}
    </button>
  );
}

export function ContactForm({ source = "contact_form", defaultService = "" }: { source?: "contact_form" | "automation_audit" | "discovery_booking"; defaultService?: string }) {
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [v, setV] = useState({
    full_name: "", email: "", phone: "", whatsapp: "", country: "", company: "", website: "", company_size: "", industry: "",
    budget_range: "", timeline: "", project_description: "", other_tools: "", hp: "",
  });
  const [method, setMethod] = useState<Method>("email");
  const [sameAsPhone, setSameAsPhone] = useState(false);
  const [tools, setTools] = useState<string[]>([]);
  const [picked, setPicked] = useState<string[]>(() => {
    const s = services.find((x) => x.title === defaultService || x.slug === defaultService);
    return s ? [s.title] : [];
  });
  const [consent, setConsent] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const started = useRef(0);
  const topRef = useRef<HTMLDivElement>(null);
  const verify = useEmailVerification();
  useEffect(() => {
    started.current = Date.now();
  }, []);

  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((s) => ({ ...s, [k]: e.target.value }));
  const toggle = (list: string[], setList: (x: string[]) => void, item: string) => setList(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  const cls = (k: string) => `${field} ${errors[k] ? "border-danger" : "border-line"}`;
  const aria = (k: string) => ({ "aria-invalid": Boolean(errors[k]) || undefined, "aria-describedby": errors[k] ? `${k}-err` : undefined });

  /** Prefix a local number with the selected country's dial code. */
  const withDial = (n: string) => withDialCode(n, v.country);
  const whatsappValue = sameAsPhone ? v.phone : v.whatsapp;

  function validate(s: number): Errors {
    const e: Errors = {};
    if (s === 0) {
      if (v.full_name.trim().length < 2) e.full_name = "Please enter your name";
      if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = "Please enter a valid email";
      if (v.phone && normalisePhone(withDial(v.phone)) === null) e.phone = "Include your country code, e.g. +44 7700 900123";
      if (whatsappValue && normalisePhone(withDial(whatsappValue)) === null) e.whatsapp = "Include your country code, e.g. +971 50 123 4567";
      if (method === "phone" && !v.phone) e.phone = "Add a phone number, or choose another contact method";
      if (method === "whatsapp" && !whatsappValue) e.whatsapp = "Add your WhatsApp number, or choose another contact method";
    }
    if (s === 1 && v.website && !/^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(v.website.trim())) e.website = "Please enter a valid website";
    if (s === 2) {
      if (!picked.length) e.services = "Choose at least one service (or “Not sure yet”)";
      if (v.project_description.trim().length < 10) e.project_description = "Tell us a little about what you need (at least a sentence)";
      if (!consent) e.consent = "Please confirm you agree to be contacted";
    }
    return e;
  }

  function go(next: number) {
    if (next > step) {
      const e = validate(step);
      setErrors(e);
      if (Object.keys(e).length) {
        track("form_error", { form: source, step: step + 1, fields: Object.keys(e).join(",") });
        document.getElementById(Object.keys(e)[0])?.focus();
        return;
      }
    } else setErrors({});
    setStep(next);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    track("form_step", { form: source, step: next + 1 });
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < 2) return go(step + 1);
    const errs = validate(2);
    setErrors(errs);
    if (Object.keys(errs).length) {
      track("form_error", { form: source, step: 3, fields: Object.keys(errs).join(",") });
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    const vstep = await verify.ensure(v.email.trim());
    if (vstep !== "ready") {
      if (vstep === "error") { setMessage(verify.error || "Couldn't send the verification code."); setStatus("error"); }
      return;
    }
    const utm = new URLSearchParams(window.location.search);
    const first = getAttribution();
    const currentTools = [...tools, ...(v.other_tools.trim() ? [v.other_tools.trim()] : [])].join(", ").slice(0, 500);
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: v.full_name.trim(),
          email: v.email.trim(),
          phone: withDial(v.phone),
          whatsapp: withDial(whatsappValue),
          preferred_contact: method,
          company: v.company.trim(),
          website: v.website.trim(),
          country: v.country,
          industry: v.industry,
          company_size: v.company_size,
          service_interest: picked[0] ?? "",
          services_needed: picked,
          budget_range: v.budget_range,
          timeline: v.timeline,
          current_tools: currentTools,
          project_description: v.project_description.trim(),
          source,
          landing_page: window.location.pathname,
          utm_source: first.utm_source ?? utm.get("utm_source") ?? undefined,
          utm_medium: first.utm_medium ?? utm.get("utm_medium") ?? undefined,
          utm_campaign: first.utm_campaign ?? utm.get("utm_campaign") ?? undefined,
          utm_term: first.utm_term ?? utm.get("utm_term") ?? undefined,
          utm_content: first.utm_content ?? utm.get("utm_content") ?? undefined,
          first_landing_page: first.first_landing_page,
          referrer: first.referrer,
          consent,
          marketing_consent: marketing,
          hp: v.hp,
          started_at: started.current || undefined,
          ...verify.payload(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.fields?.verify_code) verify.setError(data.fields.verify_code[0]);
        if (data.code === "verify_required") verify.reset();
        if (data.fields && !data.fields.verify_code) {
          const fe = Object.fromEntries(Object.entries(data.fields as Record<string, string[]>).map(([k, m]) => [k, m[0]]));
          setErrors(fe);
          const firstStep = ["full_name", "email", "phone", "whatsapp", "country"].some((k) => k in fe) ? 0 : ["company", "website", "industry", "company_size"].some((k) => k in fe) ? 1 : 2;
          setStep(firstStep);
        }
        throw new Error(data.code === "not_configured" ? `Online submissions aren't connected yet. Please email us at ${data.fallbackEmail}.` : data.error || "Something went wrong.");
      }
      setStatus("done");
      track("generate_lead", { form: source, service: picked[0], country: v.country || undefined, preferred_contact: method });
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "done") {
    const how = method === "whatsapp" ? "on WhatsApp" : method === "phone" ? "by phone" : "by email";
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
        <h2 className="mt-6 text-2xl font-bold">Thank you, {v.full_name.split(" ")[0]} — we&apos;ve got it!</h2>
        <p className="mt-2 max-w-md text-muted">We&apos;ll review your enquiry and reply {how} within one working day (Monday to Friday).</p>
        <Link href="/book-a-call" className="mt-6 text-sm font-semibold text-sky hover:underline">Prefer to pick a time now? Book a discovery call →</Link>
      </motion.div>
    );
  }

  const methods: { id: Method; label: string; Icon: typeof Mail }[] = [
    { id: "email", label: "Email", Icon: Mail },
    { id: "phone", label: "Phone call", Icon: Phone },
    { id: "whatsapp", label: "WhatsApp", Icon: MessageCircle },
  ];

  return (
    <form onSubmit={onSubmit} noValidate className="relative" aria-label={`Contact form: ${source}`} data-form={source}>
      <div ref={topRef} className="scroll-mt-28" />
      {/* Progress */}
      <ol className="mb-8 grid grid-cols-3 gap-2" aria-label="Form progress">
        {steps.map((s, i) => (
          <li key={s.title}>
            <button type="button" onClick={() => i < step && go(i)} disabled={i > step} className="w-full text-left disabled:cursor-default" aria-current={i === step ? "step" : undefined}>
              <span className="block h-1.5 overflow-hidden rounded-full bg-navy-700">
                <motion.span className="block h-full rounded-full bg-gradient-to-r from-electric to-sky" initial={false} animate={{ width: i <= step ? "100%" : "0%" }} transition={{ duration: 0.4 }} />
              </span>
              <span className={`mt-2 flex items-center gap-1.5 text-xs font-semibold ${i <= step ? "text-ink" : "text-muted"}`}>
                <span className={`grid size-5 place-items-center rounded-full text-[10px] ${i < step ? "bg-sky text-navy-950" : i === step ? "bg-electric text-white" : "bg-navy-700 text-muted"}`}>
                  {i < step ? <Check className="size-3" /> : i + 1}
                </span>
                <span className="hidden sm:inline">{s.title}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <p className="mb-5 text-sm text-muted">
        <span className="font-semibold text-ink">Step {step + 1} of 3 — {steps[step].title}.</span> {steps[step].text}
      </p>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }} className="grid gap-5 md:grid-cols-2">
          {step === 0 && (
            <>
              <Field id="full_name" label="Full name" required error={errors.full_name}>
                <input id="full_name" value={v.full_name} onChange={set("full_name")} autoComplete="name" className={cls("full_name")} {...aria("full_name")} />
              </Field>
              <Field id="email" label="Business email" required error={errors.email}>
                <input id="email" type="email" value={v.email} onChange={set("email")} autoComplete="email" className={cls("email")} {...aria("email")} />
              </Field>
              <Field id="country" label="Country" error={errors.country}>
                <select id="country" value={v.country} onChange={set("country")} className={cls("country")}>
                  <option value="">Select…</option>
                  {countries.map((c) => <option key={c}>{c}</option>)}
                </select>
              </Field>
              <Field id="phone" label="Phone" error={errors.phone} hint={dialCodes[v.country] ? `Country code ${dialCodes[v.country]} added automatically` : "Include your country code"}>
                <input id="phone" type="tel" value={v.phone} onChange={set("phone")} autoComplete="tel" placeholder={dialCodes[v.country] ? `${dialCodes[v.country]} …` : "+1 555 123 4567"} className={cls("phone")} {...aria("phone")} />
              </Field>
              <div className="md:col-span-2">
                <Field id="whatsapp" label="WhatsApp number" error={errors.whatsapp} hint="We'll only message you about this enquiry.">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <div className="relative flex-1">
                      <MessageCircle className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#25D366]" aria-hidden />
                      <input
                        id="whatsapp"
                        type="tel"
                        value={whatsappValue}
                        onChange={set("whatsapp")}
                        disabled={sameAsPhone}
                        placeholder={dialCodes[v.country] ? `${dialCodes[v.country]} …` : "+971 50 123 4567"}
                        className={`${cls("whatsapp")} pl-11 disabled:opacity-60`}
                        {...aria("whatsapp")}
                      />
                    </div>
                    <label className="flex shrink-0 items-center gap-2 text-sm text-muted">
                      <input type="checkbox" checked={sameAsPhone} onChange={(e) => setSameAsPhone(e.target.checked)} className="size-4 accent-electric" />
                      Same as phone
                    </label>
                  </div>
                </Field>
              </div>
              <fieldset className="md:col-span-2">
                <legend className="mb-2 text-sm font-medium text-ink">Preferred way to contact you</legend>
                <div className="grid grid-cols-3 gap-2">
                  {methods.map(({ id, label, Icon }) => (
                    <label key={id} className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-medium transition-colors ${method === id ? "border-sky bg-electric/20 text-ink" : "border-line text-muted hover:border-sky/50"}`}>
                      <input type="radio" name="preferred_contact" value={id} checked={method === id} onChange={() => setMethod(id)} className="sr-only" />
                      <Icon className={`size-4 ${id === "whatsapp" ? "text-[#25D366]" : "text-sky"}`} /> {label}
                    </label>
                  ))}
                </div>
              </fieldset>
            </>
          )}

          {step === 1 && (
            <>
              <Field id="company" label="Company" error={errors.company}>
                <input id="company" value={v.company} onChange={set("company")} autoComplete="organization" className={cls("company")} />
              </Field>
              <Field id="website" label="Website" error={errors.website}>
                <input id="website" value={v.website} onChange={set("website")} inputMode="url" placeholder="example.com" className={cls("website")} {...aria("website")} />
              </Field>
              <Field id="industry" label="Industry" error={errors.industry}>
                <select id="industry" value={v.industry} onChange={set("industry")} className={cls("industry")}>
                  <option value="">Select…</option>
                  {industries.map((i) => <option key={i.slug}>{i.name}</option>)}
                  <option>Other</option>
                </select>
              </Field>
              <Field id="company_size" label="Team size" error={errors.company_size}>
                <select id="company_size" value={v.company_size} onChange={set("company_size")} className={cls("company_size")}>
                  <option value="">Select…</option>
                  {companySizes.map((c) => <option key={c}>{c}</option>)}
                </select>
              </Field>
              <div className="md:col-span-2">
                <p className="mb-2 text-sm font-medium text-ink">Tools you use today <span className="text-xs font-normal text-muted">(optional — select any)</span></p>
                <div className="flex flex-wrap gap-2">
                  {toolOptions.map((t) => <Chip key={t} on={tools.includes(t)} onClick={() => toggle(tools, setTools, t)}>{t}</Chip>)}
                </div>
                <input value={v.other_tools} onChange={set("other_tools")} maxLength={200} placeholder="Other tools…" aria-label="Other tools" className={`${field} mt-3 border-line`} />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="md:col-span-2">
                <p id="services" tabIndex={-1} className="mb-2 text-sm font-medium text-ink">Services you&apos;re interested in <span className="text-sky" aria-hidden>*</span></p>
                <div className="flex flex-wrap gap-2" role="group" aria-labelledby="services" aria-describedby={errors.services ? "services-err" : undefined}>
                  {services.map((s) => <Chip key={s.slug} on={picked.includes(s.title)} onClick={() => toggle(picked, setPicked, s.title)}>{s.title}</Chip>)}
                  <Chip on={picked.includes("Not sure yet")} onClick={() => toggle(picked, setPicked, "Not sure yet")}>Not sure yet</Chip>
                </div>
                {errors.services && <p id="services-err" className="mt-1.5 flex items-center gap-1 text-xs text-danger"><AlertCircle className="size-3.5" /> {errors.services}</p>}
              </div>
              <Field id="budget_range" label="Budget range" error={errors.budget_range}>
                <select id="budget_range" value={v.budget_range} onChange={set("budget_range")} className={cls("budget_range")}>
                  <option value="">Select…</option>
                  {budgetRanges.map((b) => <option key={b}>{b}</option>)}
                </select>
              </Field>
              <Field id="timeline" label="When do you want to start?" error={errors.timeline}>
                <select id="timeline" value={v.timeline} onChange={set("timeline")} className={cls("timeline")}>
                  <option value="">Select…</option>
                  {timelines.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
              <div className="md:col-span-2">
                <Field id="project_description" label="Your business challenge" required error={errors.project_description}>
                  <textarea
                    id="project_description"
                    value={v.project_description}
                    onChange={set("project_description")}
                    rows={5}
                    maxLength={4000}
                    placeholder="What takes too much time today, what's not working, or what would you like to build?"
                    className={`${cls("project_description")} h-auto py-3`}
                    {...aria("project_description")}
                  />
                </Field>
                <p className="mt-1 text-right text-[11px] text-muted">{v.project_description.length}/4000</p>
              </div>
              <div className="space-y-3 md:col-span-2">
                <label className="flex items-start gap-3 text-sm text-muted">
                  <input id="consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 size-4 accent-electric" {...aria("consent")} />
                  <span>
                    I agree to be contacted about this enquiry by my chosen method and accept the <Link href="/privacy-policy" className="text-sky underline">privacy policy</Link>. <span className="text-sky">*</span>
                  </span>
                </label>
                {errors.consent && <p id="consent-err" className="flex items-center gap-1 text-xs text-danger"><AlertCircle className="size-3.5" /> {errors.consent}</p>}
                <CodeField v={verify} />
                <label className="flex items-start gap-3 text-sm text-muted">
                  <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} className="mt-1 size-4 accent-electric" />
                  <span>Send me occasional automation tips and updates. You can unsubscribe any time.</span>
                </label>
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Honeypot — hidden from people, tempting to bots */}
      <div className="absolute -left-[9999px]" aria-hidden>
        <label>Leave empty<input id="hp-field" value={v.hp} onChange={set("hp")} tabIndex={-1} autoComplete="off" /></label>
      </div>

      {status === "error" && (
        <div role="alert" className="mt-5 flex items-start gap-2 rounded-xl border border-danger/40 bg-danger/10 p-4 text-sm text-danger">
          <AlertCircle className="mt-0.5 size-4 shrink-0" /> {message}
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        {step > 0 ? (
          <button type="button" onClick={() => go(step - 1)} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold text-muted hover:text-ink">
            <ArrowLeft className="size-4" /> Back
          </button>
        ) : (
          <span className="text-xs text-muted">Takes about a minute · we reply within one working day</span>
        )}
        <Button type="submit" size="lg" disabled={status === "sending"} arrow={status !== "sending"}>
          {status === "sending" || verify.sending ? <><LoaderCircle className="size-4 animate-spin" /> {verify.sending ? "Sending code…" : "Sending…"}</> : step < 2 ? "Continue" : verify.awaitingCode ? "Verify & send enquiry" : "Send enquiry"}
        </Button>
      </div>
    </form>
  );
}
