import { NextResponse } from "next/server";
import { emailButton, escHtml, p, renderEmail } from "@/lib/email-template";

/**
 * POST /api/chat/alert  { conversationId }   Authorization: Bearer <user access token>
 *
 * Called by the chat after a message is sent. The database function
 * public.shx_claim_alert decides (with the caller's own permissions) whether an
 * email is due — at most one per conversation per side every 10 minutes — and
 * returns who to email. Customer → owner alert to CHAT_ALERT_TO (hello@shahidex.com);
 * owner → "new reply" email to the customer.
 */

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

  let to: string, subject: string, html: string;
  if (claim.to === "admin") {
    to = process.env.CHAT_ALERT_TO || "hello@shahidex.com";
    const who = claim.name || claim.email || "A customer";
    subject = `New message from ${who} on shahidex.com`;
    html = renderEmail({
      audience: "owner",
      preheader: (claim.preview || "Sent you a file").slice(0, 120),
      heading: `New message from ${who}`,
      body: `${p(`<strong>${escHtml(who)}</strong>${claim.email ? ` (${escHtml(claim.email)})` : ""} sent you a message:`)}
        <div style="margin:0 0 6px;padding:14px 16px;border-left:3px solid #287bff;background:#f2f6ff;border-radius:0 10px 10px 0;color:#0b1b33">${escHtml(claim.preview || "📎 Attachment").replace(/\n/g, "<br>")}</div>
        ${emailButton("Reply in your inbox", `${site}/messages`)}`,
      footerNote: "Replies must be sent from the website so they stay in the customer's chat. You'll get at most one alert per conversation every 10 minutes.",
    });
  } else {
    if (!claim.email) return NextResponse.json({ ok: true, sent: false });
    to = claim.email;
    subject = "Shahid from Shahidex replied to your message";
    html = renderEmail({
      preheader: "You have a new reply in your Shahidex chat.",
      heading: "You have a new reply",
      body: `${p(`Hi ${escHtml(claim.name?.split(" ")[0] || "there")},`)}${p("Shahid has replied to your message on shahidex.com. Open your chat to read it and continue the conversation.")}${emailButton("Read and reply", `${site}/messages`)}${p('Kind regards,<br><strong>The Shahidex team</strong>')}`,
      footerNote: "You're receiving this because you have an open conversation on shahidex.com. For your privacy, message contents are only shown after you sign in.",
    });
  }

  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], subject, html }),
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);
  return NextResponse.json({ ok: true, sent: Boolean(sent?.ok) });
}
