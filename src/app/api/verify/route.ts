import { emailCode, p as para, renderEmail } from "@/lib/email-template";
import { NextResponse } from "next/server";
import { z } from "zod";
import { isBotRequest } from "@/lib/security/bot";
import { clientIp, rateLimit, sameOrigin } from "@/lib/security/rate-limit";
import { createChallenge, verificationEnabled } from "@/lib/verify";

const schema = z.object({ email: z.string().trim().toLowerCase().email().max(200) });

/** Sends a 6-digit email verification code. Returns { required:false } when verification is not configured. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (await isBotRequest()) return NextResponse.json({ error: "Automated requests are blocked." }, { status: 403 });
  if (!verificationEnabled()) return NextResponse.json({ required: false });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please enter a valid email", fields: { email: ["Please enter a valid email"] } }, { status: 422 });
  const { email } = parsed.data;
  const rl = rateLimit(`verify:${clientIp(req)}:${email}`, 4, 15 * 60_000);
  if (!rl.ok) return NextResponse.json({ error: "Too many codes requested. Please wait a few minutes." }, { status: 429 });

  const { code, token } = createChallenge(email);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM || "Shahidex <onboarding@resend.dev>",
      to: [email],
      subject: `Your Shahidex verification code: ${code}`,
      html: renderEmail({ preheader: `Your code is ${code}. It expires in 10 minutes.`, heading: "Confirm your email address", body: `${para("Use this code to confirm your email address on shahidex.com:")}${emailCode(code)}${para("The code expires in 10 minutes.")}`, footerNote: "If you didn't request this code, you can safely ignore this email." }),
    }),
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);
  if (!res?.ok) return NextResponse.json({ required: false, warning: "email_unavailable" }); // don't block customers if email fails
  return NextResponse.json({ required: true, token });
}
