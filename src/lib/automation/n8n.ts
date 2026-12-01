import "server-only";
import { createHmac, randomUUID } from "node:crypto";

export const n8nConfigured = () => Boolean(process.env.N8N_WEBHOOK_URL && process.env.N8N_WEBHOOK_SECRET);

export type AutomationEvent = "lead.created" | "lead.updated" | "lead.qualified" | "chatbot.lead" | "booking.confirmed" | "newsletter.subscribed" | "order.created";

/** Sign `${timestamp}.${body}` with HMAC-SHA256 so n8n can verify origin and freshness. */
export function sign(body: string, timestamp: string, secret: string) {
  return createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}

/**
 * Send an event to n8n with signature, timestamp and idempotency key.
 * Retries transient failures (network / 5xx / 429) with exponential backoff.
 */
export async function sendAutomationEvent(event: AutomationEvent, data: object, idempotencyKey: string = randomUUID()) {
  const url = process.env.N8N_WEBHOOK_URL;
  const secret = process.env.N8N_WEBHOOK_SECRET;
  if (!url || !secret) return { ok: false as const, status: "not_configured" as const };

  const body = JSON.stringify({ event, id: idempotencyKey, occurred_at: new Date().toISOString(), data });
  let lastError = "";
  for (let attempt = 0; attempt < 3; attempt++) {
    const ts = Math.floor(Date.now() / 1000).toString();
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Shx-Timestamp": ts,
          "X-Shx-Signature": `sha256=${sign(body, ts, secret)}`,
          "Idempotency-Key": idempotencyKey,
        },
        body,
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) return { ok: true as const, status: "sent" as const, reference: res.headers.get("x-n8n-execution-id") ?? undefined };
      lastError = `HTTP ${res.status}`;
      if (res.status < 500 && res.status !== 429) break; // permanent failure
    } catch (e) {
      lastError = e instanceof Error ? e.message : String(e);
    }
    await new Promise((r) => setTimeout(r, 400 * 2 ** attempt));
  }
  return { ok: false as const, status: "failed" as const, error: lastError };
}
