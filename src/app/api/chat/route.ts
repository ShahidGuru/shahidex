import { NextResponse } from "next/server";
import { isBotRequest } from "@/lib/security/bot";
import { chatSchema } from "@/lib/validation";
import { clientIp, rateLimit, sameOrigin } from "@/lib/security/rate-limit";
import { getProvider } from "@/lib/ai/provider";
import { systemPrompt } from "@/lib/ai/knowledge";
import { fallbackReply } from "@/lib/ai/fallback";

const LEAD_TOKEN = "[[LEAD_FORM]]";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (await isBotRequest()) return NextResponse.json({ error: "Automated submissions are blocked. If you are a person, please message us on WhatsApp." }, { status: 403 });
  const rl = rateLimit(`chat:${clientIp(req)}`, 20, 5 * 60_000);
  if (!rl.ok) return NextResponse.json({ error: "You're sending messages quickly — please wait a moment." }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const parsed = chatSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Message too long or conversation limit reached." }, { status: 422 });

  // Keep only the most recent turns to cap tokens and cost.
  const turns = parsed.data.messages.slice(-12);
  const lastUser = [...turns].reverse().find((t) => t.role === "user")?.content ?? "";

  const provider = getProvider();
  if (provider) {
    try {
      const raw = await provider.reply(systemPrompt(), turns);
      const showLeadForm = raw.includes(LEAD_TOKEN);
      const reply = raw.replaceAll(LEAD_TOKEN, "").trim().replace(/\s*[—–-]\s*$/, ".");
      if (reply) return NextResponse.json({ reply, showLeadForm, mode: "ai" });
      console.error("[chat] provider returned empty output — using fallback");
    } catch (e) {
      console.error("[chat] provider error:", e instanceof Error ? e.message : "unknown");
      // fall through to deterministic fallback
    }
  }
  const fb = fallbackReply(lastUser);
  return NextResponse.json({ ...fb, mode: "fallback" });
}
