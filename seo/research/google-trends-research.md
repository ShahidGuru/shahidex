# Google Trends research — Shahidex

**Collected:** 2026-12-01 · **Tool:** trends.google.com (Classic Explore), Web Search, All categories, read in a real browser.
Raw extracts live in `trends-raw/`. Google Trends values are **relative 0–100 interest scores within a single comparison** — they are not search volumes, and scores from different comparisons/countries/time ranges must not be compared directly.

## What was and was not collected

| Comparison | Geo | Range | Status |
|---|---|---|---|
| AI automation · AI chatbot · AI receptionist · CRM automation · workflow automation | US | 12 m | ✅ collected (full weekly series) |
| same set | GB | 12 m | ✅ collected (full series + related queries) |
| same set | CA | 12 m | ✅ collected (series to Sep 2026 + subregions) |
| same set | AU | 12 m | ⚠️ partial (subregions + related queries; series did not render) |
| KI Automatisierung · KI Chatbot · AI automation · CRM Automatisierung · Workflow Automatisierung | DE | 12 m | ✅ collected (Nov 2025–May 2026 series + subregions) |
| automatisation IA · chatbot IA · AI automation · automatisation CRM · agent IA | FR | 12 m | ✅ collected (Nov 2025–Jul 2026) |
| AI agents · n8n · zapier · business automation · AI automation agency | US | 12 m | ✅ collected (to Jun 2026) |
| any set | US | 5 y | ❌ not collected — widget repeatedly failed to load (rate limiting) |
| NL, IE, AE, NZ, CH | — | — | ❌ not collected in this session (rate limiting / time). Next action in launch checklist. |
| Remaining seed terms (marketing/sales/customer-service automation, appointment booking chatbot, Make.com, OpenAI integration, lead generation automation, small business automation) | — | — | ❌ not collected — queued |

## Findings

1. **"AI automation" is the dominant head term** in every English market tested (US avg 46 vs AI chatbot 22, workflow automation 13, CRM automation 4, AI receptionist 3; UK 38/21/12/3/3). Relative order is identical in US, UK and CA.
2. **Strong growth Jan → Jun 2026** for "AI automation" (US 35→100 peak week of 10 May 2026; CA 58→100) and **"AI agents"** (US 26→100, ~4x). "workflow automation" spiked in Feb 2026 in US/UK/CA.
3. **Abrupt step-down across *all* terms** in mid-July 2026 (US, CA) and late Sept 2026 (UK). Because every unrelated term fell simultaneously, this looks like a Google Trends data/sampling change rather than a demand collapse. **Direction since then is recorded as "unclear".** Re-check before relying on it.
4. **n8n ≈ 2× Zapier** relative interest in the US (Nov 2025: 32 vs 14; Mar 2026: 45 vs 23). n8n is also the #1 related query for "KI Automatisierung" in Germany. → n8n content deserves priority over Zapier/Make content.
5. **"AI automation agency" has very low relative interest** (1–3 vs "business automation" 10–26). → Target it on the service/agency page, but don't expect it to drive volume; problem-led and "AI automation for [X]" terms matter more.
6. **Germany:** English "AI automation" far outweighs "KI Automatisierung" (e.g. 61 vs 3); "CRM Automatisierung"/"Workflow Automatisierung" ≈ 0. → German localisation is **low priority**; English pages can serve DE initially.
7. **France:** "agent IA" is the strongest French-language term (peak 100 early Jan 2026); "automatisation CRM" ≈ 0. → If French is localised later, lead with *agents IA*, not CRM.
8. **AI receptionist signals:** UK rising queries "nhs england ai receptionist advice", "emma ai gp receptionist rotherham", "nhs ai triage chatbot" (all Breakout); AU rising "ringcentral ai receptionist" (Breakout). → Healthcare-practice receptionist demand is emerging; comparison/vendor-alternative content is viable.
9. **CRM:** UK rising "crm and marketing automation software" (Breakout) and "crm automation tools" (+70%). → A "CRM automation tools" guide is justified.
10. **Data-quality warnings:** many "rising queries" were unrelated noise (recipes, flights) and the US set B showed Wyoming = 100 for every term. Those entries were discarded.

## Seasonality
12-month windows only; no reliable seasonal pattern can be claimed without the 5-year view. A mild late-December dip appears in US/UK/CA (holiday period).
