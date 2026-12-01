import { z } from "zod";

export const budgetRanges = ["Under $500", "$500 – $1,000", "$1,000 – $2,500", "$2,500 – $5,000", "$5,000+", "Not sure yet"] as const;
export const countries = ["United States", "United Kingdom", "Canada", "Australia", "Ireland", "New Zealand", "Germany", "France", "Netherlands", "Switzerland", "Sweden", "Denmark", "Norway", "United Arab Emirates", "Singapore", "Pakistan", "India", "Saudi Arabia", "Qatar", "Spain", "Italy", "South Africa", "Other"] as const;
const trimmed = (max: number) => z.string().trim().max(max);

export const companySizes = ["Just me", "2–10", "11–50", "51–200", "200+"] as const;
export const timelines = ["As soon as possible", "Within 1 month", "1–3 months", "3+ months", "Just exploring"] as const;
export const contactMethods = ["email", "phone", "whatsapp"] as const;

/** Normalise a phone/WhatsApp number to +E.164-style digits. Returns "" if empty, null if invalid. */
export function normalisePhone(v: string | undefined | null): string | null {
  const raw = (v ?? "").trim();
  if (!raw) return "";
  const digits = raw.replace(/[^\d+]/g, "").replace(/(?!^)\+/g, "");
  const withPlus = digits.startsWith("+") ? digits : digits.startsWith("00") ? `+${digits.slice(2)}` : `+${digits}`;
  return /^\+[1-9]\d{6,14}$/.test(withPlus) ? withPlus : null;
}

const phoneField = trimmed(40)
  .optional()
  .or(z.literal(""))
  .refine((v) => normalisePhone(v) !== null, "Please enter a valid number with country code, e.g. +44 7700 900123")
  .transform((v) => normalisePhone(v) || undefined);

export const leadSources = ["contact_form", "chatbot", "automation_audit", "discovery_booking"] as const;


export const leadSchema = z.object({
  full_name: trimmed(120).min(2, "Please enter your name"),
  email: z.string().trim().toLowerCase().email("Please enter a valid email").max(200),
  phone: phoneField,
  whatsapp: phoneField,
  preferred_contact: z.enum(contactMethods).optional(),
  company_size: z.enum(companySizes).optional().or(z.literal("")),
  timeline: z.enum(timelines).optional().or(z.literal("")),
  services_needed: z.array(trimmed(120)).max(20).optional(),
  company: trimmed(160).optional().or(z.literal("")),
  website: trimmed(200)
    .optional()
    .or(z.literal(""))
    .refine((v) => !v || /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(v), "Please enter a valid website"),
  country: z.enum(countries).optional().or(z.literal("")),
  industry: trimmed(120).optional().or(z.literal("")),
  service_interest: trimmed(120).optional().or(z.literal("")),
  budget_range: z.enum(budgetRanges).optional().or(z.literal("")),
  project_description: trimmed(4000).optional().or(z.literal("")),
  source: z.enum(leadSources).default("contact_form"),
  landing_page: trimmed(300).optional(),
  utm_source: trimmed(120).optional(),
  utm_medium: trimmed(120).optional(),
  utm_campaign: trimmed(120).optional(),
  utm_term: trimmed(120).optional(),
  utm_content: trimmed(120).optional(),
  first_landing_page: trimmed(500).optional(),
  referrer: trimmed(300).optional(),
  current_tools: trimmed(500).optional().or(z.literal("")),
  conversation_id: z.string().uuid().optional(),
  verify_code: z.string().max(10).optional(),
  verify_token: z.string().max(200).optional(),
  consent: z.literal(true, { message: "Please confirm you agree to be contacted" }),
  marketing_consent: z.boolean().optional(),
  // anti-spam
  hp: z.string().max(500).optional(), // honeypot — checked in the route, silently dropped if filled
  started_at: z.number().optional(), // ms timestamp when the form rendered
});

export type LeadInput = z.infer<typeof leadSchema>;

/** Package order from the pricing pages (invoice issued manually via Contra). */
export const orderSchema = z.object({
  full_name: trimmed(120).min(2, "Please enter your full name"),
  email: z.string().trim().toLowerCase().email("Please enter a valid email").max(200),
  whatsapp: phoneField,
  company: trimmed(160).optional().or(z.literal("")),
  country: trimmed(80).optional().or(z.literal("")),
  service_slug: trimmed(80).min(1),
  package_name: trimmed(80).min(1),
  notes: trimmed(2000).optional().or(z.literal("")),
  consent: z.literal(true, { message: "Please confirm you agree to be contacted" }),
  landing_page: trimmed(300).optional(),
  attribution: z.record(z.string(), z.string().max(500)).optional(),
  verify_code: z.string().max(10).optional(),
  verify_token: z.string().max(200).optional(),
  hp: z.string().max(500).optional(),
  started_at: z.number().optional(),
});
export type OrderInput = z.infer<typeof orderSchema>;

export const chatSchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(1200) }))
    .min(1)
    .max(24),
});

const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|live|icloud|aol|proton|protonmail|gmx|mail)\./i;

/**
 * Transparent, rule-based lead score (0–100). Guidance only — humans review and override.
 */
export function scoreLead(l: Partial<LeadInput>): { score: number; reasons: string[] } {
  const reasons: string[] = [];
  let score = 0;
  if (l.email && !FREE_MAIL.test(l.email)) { score += 20; reasons.push("Business email"); }
  if (l.website) { score += 15; reasons.push("Website supplied"); }
  if (l.service_interest) { score += 15; reasons.push("Service interest stated"); }
  if (l.project_description && l.project_description.length > 60) { score += 20; reasons.push("Defined problem"); }
  if (l.budget_range && !["Under $500", "Not sure yet"].includes(l.budget_range)) { score += 15; reasons.push("Budget fit"); }
  if (l.source === "discovery_booking" || l.source === "automation_audit") { score += 15; reasons.push("Requested consultation"); }
  return { score: Math.min(100, score), reasons };
}
