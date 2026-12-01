import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Resend inbound webhook → forwards mail sent to any @shahidex.com address (e.g. hello@) to NOTIFY_EMAIL_TO.
 * Signature verified with RESEND_WEBHOOK_SECRET (Svix scheme). The body is fetched with RESEND_READ_KEY
 * (the webhook only carries metadata); the forward is sent with the sending key and Reply-To = original sender.
 */
function verifySvix(payload: string, h: Headers, secret: string) {
  const id = h.get("svix-id"), ts = h.get("svix-timestamp"), sigs = h.get("svix-signature");
  if (!id || !ts || !sigs) return false;
  if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false; // replay protection
  const key = Buffer.from(secret.replace(/^whsec_/, ""), "base64");
  const expected = createHmac("sha256", key).update(`${id}.${ts}.${payload}`).digest("base64");
  return sigs.split(" ").some((s) => {
    const v = s.split(",")[1];
    return !!v && v.length === expected.length && timingSafeEqual(Buffer.from(v), Buffer.from(expected));
  });
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const secret = process.env.RESEND_WEBHOOK_SECRET, readKey = process.env.RESEND_READ_KEY, sendKey = process.env.RESEND_API_KEY, to = process.env.NOTIFY_EMAIL_TO;
  if (!secret || !readKey || !sendKey || !to) return NextResponse.json({ error: "not configured" }, { status: 503 });
  const payload = await req.text();
  if (!verifySvix(payload, req.headers, secret)) return NextResponse.json({ error: "invalid signature" }, { status: 401 });

  const event = JSON.parse(payload) as { type: string; data: { email_id: string } };
  if (event.type !== "email.received") return NextResponse.json({ ok: true });

  const res = await fetch(`https://api.resend.com/emails/receiving/${event.data.email_id}`, { headers: { Authorization: `Bearer ${readKey}` }, signal: AbortSignal.timeout(8000) });
  if (!res.ok) return NextResponse.json({ error: "fetch failed" }, { status: 502 }); // Resend retries the webhook
  const m = (await res.json()) as { from?: string; to?: string[]; subject?: string; html?: string | null; text?: string | null };

  // Never forward our own outbound or loop back.
  if ((m.from ?? "").toLowerCase().includes(to.toLowerCase())) return NextResponse.json({ ok: true, skipped: "loop" });

  const header = `<div style="font:13px Arial;color:#555;border-bottom:1px solid #ddd;padding-bottom:8px;margin-bottom:12px">Forwarded from <b>${esc((m.to ?? []).join(", "))}</b> · From: <b>${esc(m.from ?? "unknown")}</b><br>Reply to this email to answer the sender directly.</div>`;
  const body = m.html ?? `<pre style="font:14px/1.5 Arial;white-space:pre-wrap">${esc(m.text ?? "(no content)")}</pre>`;
  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${sendKey}`, "Content-Type": "application/json", "Idempotency-Key": `inbound-forward/${event.data.email_id}` },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM_FORWARD || "Shahidex Inbox <inbox@shahidex.com>",
      to: [to],
      reply_to: m.from ? [m.from] : undefined,
      subject: `[shahidex.com] ${m.subject ?? "(no subject)"}`,
      html: header + body,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!sent.ok) return NextResponse.json({ error: "forward failed" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
