import "server-only";
import { emailButton, emailRows, escHtml, p as para, renderEmail } from "./email-template";

/**
 * Owner/customer notifications for new orders and enquiries. Every channel is best-effort:
 * a failed notification never fails the order (the order is already saved in Supabase).
 *
 * Email (in order of preference):
 *   1. Resend — RESEND_API_KEY + EMAIL_FROM (e.g. "Shahidex <orders@shahidex.com>") → owner alert + customer confirmation.
 *   2. FormSubmit fallback — no account needed; the FIRST message sends an activation link to NOTIFY_EMAIL_TO (owner alert only).
 * WhatsApp to owner (automatic, server-side):
 *   CallMeBot — CALLMEBOT_PHONE (digits, e.g. 923021855995) + CALLMEBOT_APIKEY (free, see docs/integrations.md).
 *   Independently of this, the customer's browser opens WhatsApp with the order prefilled (see order form).
 */
export type Notified = { email_owner?: string; email_customer?: string; whatsapp_owner?: string };

const ownerEmail = () => process.env.NOTIFY_EMAIL_TO || "";
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);


async function resend(to: string, subject: string, html: string, replyTo?: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.EMAIL_FROM || "Shahidex <onboarding@resend.dev>", to: [to], subject, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`resend ${res.status}`);
  return "resend";
}

async function formsubmit(subject: string, rows: [string, string | undefined | null][], replyTo?: string) {
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://shahidex.com";
  const body: Record<string, string> = { _subject: subject, _template: "table", _captcha: "false" };
  for (const [k, v] of rows) if (v) body[k] = String(v);
  if (replyTo) body._replyto = replyTo;
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(ownerEmail())}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json", Origin: site, Referer: `${site}/pricing` },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`formsubmit ${res.status}`);
  return "formsubmit";
}

async function callmebot(text: string) {
  const phone = process.env.CALLMEBOT_PHONE, key = process.env.CALLMEBOT_APIKEY;
  if (!phone || !key) return undefined;
  const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(phone)}&text=${encodeURIComponent(text)}&apikey=${encodeURIComponent(key)}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`callmebot ${res.status}`);
  return "callmebot";
}

const settle = async (p: () => Promise<string | undefined>) => {
  try {
    return (await p()) ?? "skipped";
  } catch (e) {
    return `failed: ${e instanceof Error ? e.message : "error"}`;
  }
};

export async function notifyOwnerAndCustomer(opts: {
  subject: string;
  rows: [string, string | undefined | null][];
  whatsappText: string;
  /** Extra trusted HTML appended to the owner email (e.g. a quick-invoice box). */
  ownerExtraHtml?: string;
  customer?: { email: string; name: string; subject: string; html: string };
}): Promise<Notified> {
  const owner = ownerEmail();
  const ownerHtml = renderEmail({
    audience: "owner",
    preheader: opts.subject,
    heading: opts.subject,
    body: `${emailRows(opts.rows)}${opts.customer?.email ? para(`Reply to this email to answer ${escHtml(opts.customer.name || "the customer")} directly.`) : ""}${opts.ownerExtraHtml ?? ""}`,
  });
  const replyTo = opts.customer?.email;
  const [email_owner, email_customer, whatsapp_owner] = await Promise.all([
    settle(async () => {
      if (!owner) return "skipped: NOTIFY_EMAIL_TO not set";
      return process.env.RESEND_API_KEY ? resend(owner, opts.subject, ownerHtml, replyTo) : formsubmit(opts.subject, opts.rows, replyTo);
    }),
    settle(async () => (opts.customer && process.env.RESEND_API_KEY ? resend(opts.customer.email, opts.customer.subject, opts.customer.html, owner || undefined) : "skipped")),
    settle(() => callmebot(opts.whatsappText)),
  ]);
  return { email_owner, email_customer, whatsapp_owner };
}

export const customerEmailHtml = (name: string, intro: string, rows: [string, string | undefined | null][], whatsappDigits: string, opts?: { heading?: string; preheader?: string }) =>
  renderEmail({
    preheader: opts?.preheader ?? intro,
    heading: opts?.heading ?? "Thank you — we've got it",
    body: `${para(`Hi ${escHtml(name.split(" ")[0] || name)},`)}${para(escHtml(intro))}${emailRows(rows)}${para("Shahid will personally review your details and reply within a few hours on working days.")}${emailButton("Book a free 30-minute call", "https://shahidex.com/book-a-call")}${para(`Prefer to talk now? Message us on <a href="https://wa.me/${whatsappDigits}" style="color:#287bff">WhatsApp (+${whatsappDigits})</a> or simply reply to this email.`)}${para('Kind regards,<br><strong>Shahid Iqbal</strong><br><span style="color:#7a879c">Founder, Shahidex</span>')}`,
  });

/** Owner-email box for creating the Contra invoice straight away instead of waiting for the scheduled draft. */
export function quickInvoiceHtml(o: { name: string; email: string; company?: string | null; line: string; amount: number }) {
  const row = (k: string, v: string) => `<tr><td style="color:#555;padding:3px 8px 3px 0"><b>${esc(k)}</b></td><td style="padding:3px 0">${esc(v)}</td></tr>`;
  return `<div style="margin-top:20px;padding:16px;border:1px solid #d6dcff;border-radius:10px;background:#f6f7ff;font:14px/1.5 Arial,sans-serif">
<p style="margin:0 0 8px;font-weight:600">Invoice it now (about 1 minute)</p>
<table cellpadding="0" style="border-collapse:collapse;margin-bottom:12px">${row("Client email", o.email)}${row("Client name", o.name)}${o.company ? row("Company", o.company) : ""}${row("Line item", o.line)}${row("Amount", `$${o.amount} × 1`)}${row("Due", "Upon receipt")}${row("Fees", "Client pays platform + processing")}</table>
<a href="https://contra.com/w/shahid_expert/invoices/new" style="display:inline-block;background:#14171F;color:#fff;text-decoration:none;padding:10px 18px;border-radius:20px;font-weight:600">Create invoice in Contra →</a>
<p style="margin:10px 0 0;color:#666;font-size:12px">Or do nothing: a ready-made draft link arrives within the hour. If you invoice it yourself first, just ignore that draft.</p></div>`;
}
