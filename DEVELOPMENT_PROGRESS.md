# Development Progress

_Last updated: 29 Nov 2026_

## Feature status

Legend: ✅ Complete and tested · 🔑 Implemented, awaiting credentials · 🟡 Partially implemented · ⬜ Not implemented

### Public website (Phase 1)
| Feature | Status | Notes |
|---|---|---|
| Design system (tokens, buttons, cards, accordion, forms, badges, empty/loading states) | ✅ | `globals.css`, `components/ui` |
| Homepage — all 15 sections | ✅ | Testimonials replaced by an honest "How we work" section until verified feedback exists |
| Animations + reduced-motion support | ✅ | Verified with `reducedMotion: "reduce"` in Playwright |
| 8 service pages | ✅ | Unique content, FAQs, workflows, Service + FAQPage schema |
| 8 industry pages | ✅ | Industry-specific problems & workflows (no doorway pages) |
| 6 solution pages | ✅ | Each lists limitations and human hand-off |
| Pricing (editable, show/hide, custom quote, currency) | ✅ | `content/site-content.ts` |
| About, Case Studies, Portfolio | ✅ | Demo projects clearly labelled; team section is a placeholder |
| Blog index + articles (TOC, Article schema) | ✅ | 3 starter articles bundled locally |
| Contact form (validation, honeypot, time-trap, consent, UTM capture) | ✅ / 🔑 | Storage needs Supabase or n8n |
| Book a call | 🔑 | Embeds Calendly when `NEXT_PUBLIC_CALENDLY_URL` is set; otherwise an enquiry form |
| Privacy / Terms / Cookie policy | 🟡 | Templates — **need legal review** |
| 404 page (real 404 status for unknown slugs) | ✅ | |
| Responsive (mobile/tablet/desktop) | ✅ | Checked at 390px and 1440px; no horizontal overflow |

### Backend & integrations
| Feature | Status | Notes |
|---|---|---|
| `/api/leads` — validation, CSRF origin check, rate limit, dedupe, scoring, consent records, activity | ✅ / 🔑 | Logic tested; DB writes need Supabase |
| Rule-based lead scoring (transparent, human-overridable) | ✅ | Unit tested |
| `/api/chat` AI assistant (OpenAI Responses API, provider adapter, grounding, injection defences, token caps) | 🔑 | Needs `OPENAI_API_KEY` |
| Chat fallback mode (no AI key / provider outage) | ✅ | Tested in browser |
| Chat widget (minimise, restart, typing, errors+retry, consent lead form, session persistence, human option) | ✅ | |
| n8n signed webhooks (HMAC-SHA256, timestamp, idempotency key, retries) | 🔑 | Unit tested signing; needs `N8N_WEBHOOK_URL/SECRET` |
| Supabase schema + RLS migration | ✅ | Applied to project `home-service-connect` in an isolated `shahidex` schema; RPC functions tested (insert, dedupe, consent, wrong-secret rejection) |
| GA4 + Microsoft Clarity (consent-gated) | 🔑 | |
| Search Console verification | 🔑 | `GOOGLE_SITE_VERIFICATION` |
| SEO: metadata, canonicals, OG/Twitter, sitemap, robots, breadcrumbs, JSON-LD | ✅ | |
| Security headers, server-only secrets | ✅ | No secrets found in client bundles |

### Not yet built (later phases)
| Feature | Status |
|---|---|
| Admin dashboard (`/admin`: auth, leads, CRM kanban, settings) | ⬜ |
| Sanity CMS + Studio, preview, revalidation webhooks | ⬜ (content is in `src/content/*.ts` for now) |
| Transactional email provider (handled via n8n for now) | ⬜ |
| Google Calendar API booking with double-booking prevention | ⬜ (Calendly embed covers Phase 1) |
| AI blog assistant / SEO planner | ⬜ |
| Data access / deletion request workflow UI | ⬜ (manual via email for now) |
| Shared rate-limit store for serverless (e.g. Upstash Redis) | ⬜ |

## Testing status (executed)
- `npm run typecheck` — pass
- `npm run lint` — pass
- `npm test` — 15/15 unit tests pass (validation, scoring, fallback assistant, webhook signing, schema helpers)
- `npm run build` — pass, 51 routes prerendered
- `npm run test:e2e` — 11/11 browser checks pass (mobile menu, no overflow, chatbot flow, pricing tabs, form validation & focus, not-configured message, reduced motion, 404)
- API checks with curl — validation 422, not-configured 503, cross-origin 403, honeypot silently dropped, rate limit 429 on 6th request, oversize chat 422
- Not run: Lighthouse/Core Web Vitals, RLS policy tests against a live database, schema validation in Google's Rich Results Test

## Known issues
- Unknown-slug 404 pages log a harmless React hydration warning (#418) in the console because the header's active tab differs between the rewritten server path and the browser URL. Visitors see the correct 404 page.
- In-memory rate limiting is per server instance; use a shared store in production on serverless.
- Default `OPENAI_MODEL` is `gpt-5-mini`; confirm the model is available on your OpenAI account.

## Required credentials
See `.env.example`. Minimum for a working launch: `NEXT_PUBLIC_SITE_URL`, Supabase (URL + service-role key) **or** n8n webhook, and optionally `OPENAI_API_KEY`, `NEXT_PUBLIC_CALENDLY_URL`, `NEXT_PUBLIC_GA_ID`.

## Next steps
1. Replace placeholder contact details/socials in `src/config/site.ts`.
2. Create the Supabase project and run `supabase/migrations/*`.
3. Build the n8n "new enquiry" workflow (verify signature → email team → acknowledge customer).
4. Add OpenAI key and Calendly URL; deploy to Vercel.
5. Phase 2: admin dashboard + Sanity CMS.
