import "server-only";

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

function table(rows: [string, string | undefined | null][]) {
  return `<table cellpadding="6" style="border-collapse:collapse;font:14px/1.4 Arial,sans-serif">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="color:#555;border-bottom:1px solid #eee"><b>${esc(k)}</b></td><td style="border-bottom:1px solid #eee">${esc(String(v)).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;
}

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
  customer?: { email: string; name: string; subject: string; html: string };
}): Promise<Notified> {
  const owner = ownerEmail();
  const ownerHtml = `<h2 style="font:600 18px Arial">${esc(opts.subject)}</h2>${table(opts.rows)}`;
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

export const customerEmailHtml = (name: string, intro: string, rows: [string, string | undefined | null][], whatsappDigits: string) => `
<div style="font:14px/1.6 Arial,sans-serif;color:#111;max-width:560px">
  <p>Hi ${esc(name.split(" ")[0] || name)},</p>
  <p>${esc(intro)}</p>
  ${table(rows)}
  <p>We'll reply within an hour. If you'd like to talk now, message us on WhatsApp: <a href="https://wa.me/${whatsappDigits}">+${whatsappDigits}</a>.</p>
  <p>— Shahidex<br><span style="color:#666">Intelligent Systems. Smarter Businesses.</span></p>
</div>`;
