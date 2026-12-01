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

## Orders & notifications (one-click)

Flow: customer picks a package (service page `#pricing` or `/pricing`) → order dialog (name, email, WhatsApp, country, company, notes) → **one click**:
1. Order saved to Supabase `shahidex.orders` (ref like `SHX-261201-AB12`, price taken from `src/content/service-pricing.ts` server-side).
2. Email alert to `NOTIFY_EMAIL_TO` (+ confirmation to the customer when Resend is configured).
3. Automatic WhatsApp alert to the owner via CallMeBot (when `CALLMEBOT_APIKEY` is set).
4. The customer's WhatsApp opens with the order prefilled, addressed to +92 302 1855995 (if they keep the box ticked).
5. n8n `order.created` event (when n8n is configured).
Then issue the invoice in Contra and set the order status (`new → contacted → invoiced → paid`).

Contact-form enquiries trigger the same owner email + WhatsApp alerts.

| Env var | Purpose |
|---|---|
| `NOTIFY_EMAIL_TO` | Owner inbox (set) |
| `RESEND_API_KEY`, `EMAIL_FROM` | Recommended email provider (verify shahidex.com in Resend; DNS is on Vercel) |
| *(none)* | Without Resend, owner alerts use FormSubmit — the first alert sends an **activation email**; click it once |
| `CALLMEBOT_PHONE` | Owner WhatsApp digits (set: 923021855995) |
| `CALLMEBOT_APIKEY` | From CallMeBot: save +34 644 66 32 62 in contacts, WhatsApp it "I allow callmebot to send me messages", it replies with your key |

### Live configuration (2026-12-01)
- Resend domain **shahidex.com** verified (us-east-1), sending + receiving. DNS records added in Vercel DNS.
- `RESEND_API_KEY` (sending-only, restricted to shahidex.com), `EMAIL_FROM=Shahidex <orders@shahidex.com>`.
- Inbound: any `@shahidex.com` address (e.g. hello@) → Resend webhook `/api/inbound-email` → forwarded to `NOTIFY_EMAIL_TO` with Reply-To = sender. Uses `RESEND_READ_KEY` + `RESEND_WEBHOOK_SECRET`.
- Email verification codes are active on orders and contact forms (Resend configured).
- Bot protection: Vercel BotID on all form/chat endpoints.
- Contra: connected via Claude (MCP). A scheduled task creates Contra **invoice drafts** for new orders and emails the owner the links; the owner reviews and sends in Contra.
