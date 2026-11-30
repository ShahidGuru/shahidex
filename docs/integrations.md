# Integrations

## n8n (signed webhooks)
Events sent: `lead.created`, `lead.updated`, `chatbot.lead` (booking/qualified events are reserved for Phase 2).

Headers: `X-Shx-Timestamp`, `X-Shx-Signature: sha256=<hex>`, `Idempotency-Key`.
Body: `{ event, id, occurred_at, data }`.

**Verify in n8n** (Code node right after the Webhook node; set the Webhook to pass raw body):
```js
const crypto = require('crypto');
const ts = $json.headers['x-shx-timestamp'];
const sig = ($json.headers['x-shx-signature'] || '').replace('sha256=', '');
const raw = JSON.stringify($json.body); // or the raw body if enabled
const expected = crypto.createHmac('sha256', $env.SHX_WEBHOOK_SECRET).update(`${ts}.${raw}`).digest('hex');
if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) throw new Error('Bad signature');
if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) throw new Error('Stale request');
return $input.all();
```
Use `Idempotency-Key` to skip duplicates (e.g. store processed keys in a data table). Suggested Workflow A: verify → notify team (email/Slack) → acknowledgement email to the customer → respond 200.

The site retries network errors, 429 and 5xx up to 3 times and records the result in `automation_logs`.

## OpenAI
`src/lib/ai/provider.ts` uses the official `openai` SDK and the Responses API. Add other providers by implementing the `AIProvider` interface and selecting it with `AI_PROVIDER`. Replies are capped by `OPENAI_MAX_OUTPUT_TOKENS`; conversations are trimmed to the last 12 turns; chat is rate-limited to 20 requests / 5 min per IP.

## Supabase
All Shahidex tables live in the `shahidex` schema, which `anon` cannot access. The website server writes only through `public.shx_submit_lead` and `public.shx_log_automation` (SECURITY DEFINER), which reject calls without `SUPABASE_RPC_SECRET`. RLS policies per role are ready for the Phase 2 admin dashboard. To read data from the API later, add `shahidex` to Settings → API → Exposed schemas.

## Calendly
Set `NEXT_PUBLIC_CALENDLY_URL`. Availability, time zones and double-booking prevention are handled by Calendly. For CRM sync of bookings, use a Calendly → n8n webhook.

## Analytics
GA4 and Clarity load only after the visitor accepts analytics cookies. Conversion events can be added with `gtag('event', 'generate_lead')` in the forms' success handlers.

## Payments — Contra payment links

Paddle is not used (its Acceptable Use Policy excludes human/IT services). Checkout runs on Contra's hosted pages.

1. In Contra, create a payment link per package: https://contra.com/payment-link/new (title = package name, amount = price or deposit).
2. Paste each URL into `checkoutUrl` for that package in `src/content/site-content.ts` (and `pricing.maintenance.checkoutUrl` for maintenance).
3. Push to `main`. Cards with a link show **Get started → Secure checkout via Contra**; cards without one keep **Discuss this package**.

Only `https://contra.com/...` URLs render (see `src/lib/checkout.ts`). Payouts: Contra wallet → Payoneer / bank / USDC (check availability for your country in the Contra wallet).
