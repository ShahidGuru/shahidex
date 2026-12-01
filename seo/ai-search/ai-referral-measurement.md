# AI referral measurement

## What is in place (2026-12-02)

| Source | How it's captured | Where to see it |
|---|---|---|
| First-touch attribution | Browser stores landing page, referring **host** (privacy: host only) and UTM tags for the session | Sent with enquiries and orders |
| Classification | `src/lib/ai-referral.ts` maps referrer/utm_source → ChatGPT, Perplexity, Microsoft Copilot, Google Gemini, Claude (AI) vs Google Search, Bing, DuckDuckGo, other | "Found us via" line in every owner enquiry/order email |
| Database report | `shahidex.ai_referral_report` view (leads + orders, `source`, `is_ai`, landing page) | Supabase SQL: `select source, count(*) from shahidex.ai_referral_report group by 1 order by 2 desc;` |
| ChatGPT | OpenAI appends `utm_source=chatgpt.com` to referral links | Captured automatically |
| Search Console | AI Overviews/AI Mode clicks are inside "Web" performance. Connected to Claude via **Supermetrics** (data source `GW`, account `sc-domain:shahidex.com`) on 2026-12-02 — no rows yet (property verified 2026-12-01; Google needs a few days) | search.google.com/search-console |
| Bing Webmaster Tools | Impressions/clicks incl. Copilot surfaces | bing.com/webmasters |

## Limits
Many AI apps send no referrer; those visits appear as "Direct / unknown". GA4 isn't configured yet (needs the owner's Google Analytics property ID → `NEXT_PUBLIC_GA_ID`). We never rewrite incoming links.

## Monthly report
1. Supabase query above (leads/orders by source, AI share).
2. Search Console: clicks, impressions, top queries/pages.
3. Bing Webmaster Tools: impressions, indexed pages.
4. Citation log summary (see methodology).
