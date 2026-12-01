import { NextResponse } from "next/server";
import { isBotRequest } from "@/lib/security/bot";
import { leadSchema } from "@/lib/validation";
import { clientIp, rateLimit, sameOrigin } from "@/lib/security/rate-limit";
import { submitLead } from "@/services/lead-service";
import { site } from "@/config/site";
import { checkChallenge, verificationEnabled } from "@/lib/verify";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (await isBotRequest()) return NextResponse.json({ error: "Automated submissions are blocked. If you are a person, please message us on WhatsApp." }, { status: 403 });

  const rl = rateLimit(`lead:${clientIp(req)}`, 5, 10 * 60_000);
  if (!rl.ok) return NextResponse.json({ error: "Too many submissions. Please try again later." }, { status: 429, headers: { "Retry-After": String(rl.retryAfter ?? 600) } });

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the highlighted fields.", fields: parsed.error.flatten().fieldErrors }, { status: 422 });
  }

  // Spam traps: honeypot filled or submitted faster than a human could.
  const { hp, started_at } = parsed.data;
  if (hp || (started_at && Date.now() - started_at < 2500)) {
    return NextResponse.json({ ok: true }); // pretend success to bots
  }

  // Website forms must verify the email when an email provider is configured (chatbot leads are exempt).
  if (verificationEnabled() && parsed.data.source !== "chatbot") {
    if (!parsed.data.verify_token) return NextResponse.json({ error: "Please verify your email first.", code: "verify_required" }, { status: 422 });
    if (!checkChallenge(parsed.data.email, parsed.data.verify_code, parsed.data.verify_token))
      return NextResponse.json({ error: "That code is incorrect or has expired.", fields: { verify_code: ["That code is incorrect or has expired"] } }, { status: 422 });
  }

  const result = await submitLead(parsed.data);
  if (!result.ok) {
    const status = result.reason === "not_configured" ? 503 : 500;
    return NextResponse.json({ error: result.message, code: result.reason, fallbackEmail: site.contact.email }, { status });
  }
  return NextResponse.json({ ok: true });
}
