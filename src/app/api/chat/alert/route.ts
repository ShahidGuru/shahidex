import { NextResponse } from "next/server";

/**
 * POST /api/chat/alert  { conversationId }   Authorization: Bearer <user access token>
 *
 * Called by the chat after a message is sent. The database function
 * public.shx_claim_alert decides (with the caller's own permissions) whether an
 * email is due — at most one per conversation per side every 10 minutes — and
 * returns who to email. Customer → owner alert to CHAT_ALERT_TO (hello@shahidex.com);
 * owner → "new reply" email to the customer.
 */
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

type Claim = { to: "admin" | "customer"; email: string | null; name: string | null; preview?: string } | null;

export async function POST(req: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  let conversationId = "";
  try {
    conversationId = String((await req.json())?.conversationId ?? "");
  } catch {}
  if (!url || !key || !token || !/^[0-9a-f-]{36}$/i.test(conversationId)) return NextResponse.json({ ok: false }, { status: 400 });

  const res = await fetch(`${url}/rest/v1/rpc/shx_claim_alert`, {
    method: "POST",
    cache: "no-store",
    headers: { apikey: key, Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ conv: conversationId }),
  });
  if (!res.ok) return NextResponse.json({ ok: false }, { status: res.status === 401 ? 401 : 502 });
  const claim = (await res.json()) as Claim;
  if (!claim) return NextResponse.json({ ok: true, sent: false });

  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://shahidex.com";
  const from = process.env.EMAIL_FROM || "Shahidex <orders@shahidex.com>";
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return NextResponse.json({ ok: true, sent: false, reason: "email not configured" });

  let to: string, subject: string, html: string, replyTo: string | undefined;
  if (claim.to === "admin") {
    to = process.env.CHAT_ALERT_TO || "hello@shahidex.com";
    const who = claim.name || claim.email || "A customer";
    subject = `💬 New message from ${who}`;
    replyTo = undefined; // replies must go through the site chat so they stay in the thread
    html = `<div style="font:15px/1.5 Arial,sans-serif;color:#111">
      <p><b>${esc(who)}</b>${claim.email ? ` (${esc(claim.email)})` : ""} sent you a message on shahidex.com:</p>
      <blockquote style="margin:12px 0;padding:10px 14px;border-left:3px solid #287bff;background:#f4f7ff">${esc(claim.preview || "📎 Attachment").replace(/\n/g, "<br>")}</blockquote>
      <p><a href="${site}/messages" style="display:inline-block;background:#287bff;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none">Reply in your inbox</a></p>
      <p style="color:#777;font-size:12px">You'll get at most one alert per conversation every 10 minutes.</p></div>`;
  } else {
    if (!claim.email) return NextResponse.json({ ok: true, sent: false });
    to = claim.email;
    subject = "Shahid replied to your message";
    html = `<div style="font:15px/1.5 Arial,sans-serif;color:#111">
      <p>Hi ${esc(claim.name?.split(" ")[0] || "there")},</p>
      <p>You have a new reply from Shahid at Shahidex.</p>
      <p><a href="${site}/messages" style="display:inline-block;background:#287bff;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none">Read and reply</a></p>
      <p style="color:#777;font-size:12px">You're receiving this because you have an open conversation on shahidex.com.</p></div>`;
  }

  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], subject, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);
  return NextResponse.json({ ok: true, sent: Boolean(sent?.ok) });
}
