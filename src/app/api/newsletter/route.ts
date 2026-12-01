import { NextResponse } from "next/server";
import { isBotRequest } from "@/lib/security/bot";
import { z } from "zod";
import { clientIp, rateLimit, sameOrigin } from "@/lib/security/rate-limit";
import { rpc, supabaseConfigured } from "@/lib/supabase/server";
import { sendAutomationEvent } from "@/lib/automation/n8n";
import { site } from "@/config/site";

const schema = z.object({
  email: z.string().trim().toLowerCase().email("Please enter a valid email").max(200),
  source: z.string().max(50).optional(),
  hp: z.string().max(500).optional(),
});

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (await isBotRequest()) return NextResponse.json({ error: "Automated submissions are blocked. If you are a person, please message us on WhatsApp." }, { status: 403 });
  const rl = rateLimit(`nl:${clientIp(req)}`, 5, 10 * 60_000);
  if (!rl.ok) return NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 422 });
  if (parsed.data.hp) return NextResponse.json({ ok: true });

  if (!supabaseConfigured()) {
    return NextResponse.json({ error: `Newsletter signups aren't connected yet. Email us at ${site.contact.email}.`, code: "not_configured" }, { status: 503 });
  }
  try {
    await rpc("shx_subscribe", { p_email: parsed.data.email, p_source: parsed.data.source ?? "website", p_consent_version: "2026-11-v1" });
    await sendAutomationEvent("newsletter.subscribed", { email: parsed.data.email, source: parsed.data.source ?? "website" });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[newsletter]", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
