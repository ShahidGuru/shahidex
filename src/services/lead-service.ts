import { sourceLabel } from "@/lib/ai-referral";
import "server-only";
import { createHash } from "node:crypto";
import { rpc, supabaseConfigured } from "@/lib/supabase/server";
import { n8nConfigured, sendAutomationEvent } from "@/lib/automation/n8n";
import { scoreLead, type LeadInput } from "@/lib/validation";
import { customerEmailHtml, notifyOwnerAndCustomer } from "@/lib/notify";
import { site } from "@/config/site";

const CONSENT_TEXT_VERSION = "2026-11-v1";

export type LeadResult =
  | { ok: true; stored: boolean; automation: string; duplicate: boolean }
  | { ok: false; reason: "not_configured" | "error"; message: string };

/**
 * New enquiry pipeline:
 * validate (done by caller) → dedupe + create/update lead + consent + activity
 * (one transaction in Postgres) → automation webhook (n8n) → automation log.
 */
export async function submitLead(input: LeadInput): Promise<LeadResult> {
  if (!supabaseConfigured() && !n8nConfigured()) {
    return { ok: false, reason: "not_configured", message: "Lead storage is not configured yet." };
  }

  const { score, reasons } = scoreLead(input);
  const lead = {
    full_name: input.full_name,
    email: input.email,
    phone: input.phone || null,
    company: input.company || null,
    website: input.website || null,
    country: input.country || null,
    industry: input.industry || null,
    service_interest: input.service_interest || null,
    budget_range: input.budget_range || null,
    project_description: input.project_description || null,
    source: input.source,
    landing_page: input.landing_page ?? null,
    utm_source: input.utm_source ?? null,
    utm_medium: input.utm_medium ?? null,
    utm_campaign: input.utm_campaign ?? null,
    score,
    score_reasons: reasons,
  };

  // Idempotency: same email + same message on the same day maps to the same key.
  const idem = createHash("sha256")
    .update(`${input.email}|${input.project_description ?? ""}|${new Date().toISOString().slice(0, 10)}`)
    .digest("hex")
    .slice(0, 32);

  try {
    let leadId: string | undefined;
    let duplicate = false;
    if (supabaseConfigured()) {
      const r = await rpc<{ lead_id: string; duplicate: boolean }>("shx_submit_lead", {
        p_lead: lead,
        p_marketing: Boolean(input.marketing_consent),
        p_consent_version: CONSENT_TEXT_VERSION,
      });
      leadId = r.lead_id;
      duplicate = r.duplicate;
      // Attribution is best-effort: never fail the lead because of it.
      await rpc("shx_lead_attribution", {
        p_lead_id: leadId,
        p_attr: {
          first_landing_page: input.first_landing_page ?? input.landing_page ?? null,
          referrer: input.referrer ?? null,
          utm_term: input.utm_term ?? null,
          utm_content: input.utm_content ?? null,
          conversion_page: input.landing_page ?? null,
          current_tools: input.current_tools || null,
          whatsapp: input.whatsapp || null,
          preferred_contact: input.preferred_contact ?? null,
          company_size: input.company_size || null,
          timeline: input.timeline || null,
          services_needed: input.services_needed?.length ? input.services_needed : null,
        },
      }).catch(() => undefined);
    }

    const event = input.source === "chatbot" ? "chatbot.lead" : duplicate ? "lead.updated" : "lead.created";
    const auto = await sendAutomationEvent(event, { lead_id: leadId, ...lead, conversation_id: input.conversation_id }, idem);

    if (supabaseConfigured()) {
      await rpc("shx_log_automation", {
        p_workflow: "new_enquiry",
        p_trigger: input.source,
        p_event: idem,
        p_status: auto.status,
        p_reference: "reference" in auto ? auto.reference ?? null : null,
        p_error: "error" in auto ? auto.error : null,
      }).catch((e) => console.error("[automation_log]", e instanceof Error ? e.message : e));
    }

    // Owner alert (email + WhatsApp) and customer confirmation — best-effort, never blocks the response.
    if (!duplicate) {
      const services = input.services_needed?.length ? input.services_needed.join(", ") : input.service_interest;
      const rows: [string, string | undefined | null][] = [
        ["Source", input.source], ["Name", input.full_name], ["Email", input.email], ["Phone", input.phone], ["WhatsApp", input.whatsapp],
        ["Preferred contact", input.preferred_contact], ["Company", input.company], ["Website", input.website], ["Country", input.country],
        ["Industry", input.industry], ["Team size", input.company_size], ["Services", services], ["Budget", input.budget_range],
        ["Timeline", input.timeline], ["Tools", input.current_tools], ["Message", input.project_description], ["Landing page", input.first_landing_page ?? input.landing_page],
        ["Found us via", sourceLabel(input.referrer, input.utm_source)],
      ];
      await notifyOwnerAndCustomer({
        subject: `New enquiry from ${input.full_name}${services ? ` · ${services}` : ""}`,
        rows,
        whatsappText: `📩 New enquiry (${input.source})\n${input.full_name} · ${input.email}${input.whatsapp ? ` · WA ${input.whatsapp}` : ""}${input.phone ? ` · ${input.phone}` : ""}\nPrefers: ${input.preferred_contact ?? "email"}${services ? `\nServices: ${services}` : ""}${input.budget_range ? `\nBudget: ${input.budget_range}` : ""}${input.project_description ? `\n${input.project_description.slice(0, 400)}` : ""}`,
        customer: {
          email: input.email,
          name: input.full_name,
          subject: "Thanks for contacting Shahidex — we've received your enquiry",
          html: customerEmailHtml(input.full_name, "Thank you for getting in touch with Shahidex. Here is a copy of the details you sent us:", rows.filter(([k]) => ["Services", "Budget", "Timeline", "Message"].includes(k)), site.contact.whatsapp, { heading: "We've received your enquiry", preheader: "Thanks for getting in touch — Shahid will reply within a few hours." }),
        },
      }).catch(() => undefined);
    }

    return { ok: true, stored: supabaseConfigured(), automation: auto.status, duplicate };
  } catch (e) {
    console.error("[lead-service]", e instanceof Error ? e.message : e);
    return { ok: false, reason: "error", message: "We couldn't save your enquiry. Please try again or email us." };
  }
}
