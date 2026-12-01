# AI search optimisation — implementation report

**Date:** 2026-12-02 · Site: https://shahidex.com · Commit: see git log ("AI search: …")

Status key: ✅ Completed and tested · 🟡 Implemented, not yet tested/confirmed · 🔑 Requires account access · 👤 Requires human review · ⬜ Not completed

## 1. Platforms researched
Google (AI Overviews, AI Mode, Gemini grounding), OpenAI ChatGPT search, Microsoft Bing/Copilot, Perplexity, IndexNow — ✅ `platform-research.md`.

## 2. Official documentation reviewed
Google: AI features (2025-12-10), AI optimization guide (2026-07-10), helpful content, robots intro, Gemini grounding docs · OpenAI: publishers FAQ, ChatGPT search help · Bing Webmaster Guidelines · Perplexity crawler docs · IndexNow docs. ✅

## 3. Crawler access findings
All documented search crawlers allowed; no custom WAF; BotID limited to form APIs; no noindex/noarchive/nocache. Googlebot ✅ verified (Search Console fetch); Bingbot 🟡 site verified + sitemap accepted, crawl pending; OAI-SearchBot / PerplexityBot 🟡 allowed, no log evidence yet. `crawler-access-audit.md`.

## 4. Technical SEO issues
4 long titles fixed ✅; About H1 entity fix ✅; 0 broken links/orphans ✅; sitemap +3 URLs ✅. `ai-search-technical-audit.md`.

## 5. AI search content gaps
32-question map with status per question; gaps: agency explainer, Make vs Zapier, OpenAI↔HubSpot, appointment booking, speed to lead, BPA, agents vs chatbots, human approval. ✅ `conversational-keyword-map.csv`, `ai-search-content-plan.md`.

## 6. Brand entity improvements
Organization schema (`@id`, description, knowsAbout, founder Person with LinkedIn/Contra sameAs, contactPoint), WebSite publisher, AboutPage schema; About page rebuilt with "Shahidex in plain facts", founder section, services list; reviewer name links to founder section. ✅ (live). Founder bio drawn only from his public Contra/LinkedIn info — 👤 owner to confirm wording.

## 7. Service page improvements
"Is it right for you?" (suitable for / what we need to start / honest limitations) on AI Automation, AI Chatbot, CRM Automation, Workflow Automation, AI Agents, AI Receptionist ✅ live. 13 new FAQs answering the prompt's required questions ✅ (FAQPage schema updates automatically).

## 8. Content topics created
Knowledge Centre `/resources` (topics × problems × services) ✅; `/resources/workflow-examples` — 6 original diagrammed workflows labelled illustrative ✅; `/resources/automation-roi-calculator` — tested live (inputs → outputs match formula) ✅.

## 9. Structured data changes
See `structured-data-audit.md`. All JSON-LD parsed without errors across 79 URLs ✅. Rich Results Test spot-check 👤.

## 10. Internal linking changes
Header "Blog" → "Resources" (hub); footer adds Knowledge Centre, Workflow Examples, ROI Calculator; hub links every published article to its service; workflow examples link to services, pricing and calculator. ✅

## 11. Analytics and referral tracking
AI-referral classifier (unit-tested, 3 new tests) → "Found us via" on every enquiry/order email ✅; `shahidex.ai_referral_report` view + `classify_source()` in Supabase (verified with test inputs) ✅; GA4 ⬜ 🔑 (needs property ID).

## 12. Benchmark prompts created
74 prompts (38 global, 36 country-specific incl. German/French variants) ✅ `benchmark-prompts.csv`; method ✅ `citation-monitoring-methodology.md`. First monthly test run ⬜ (do in week 1 of January after indexing).

## 13. Features implemented and tested
IndexNow key + `/api/indexnow` (secret-protected) — live submission of 79 URLs returned HTTP 202 ✅ · Resource pages return 200 ✅ · Unit tests 30/30 ✅ · Production build ✅ · Local crawl clean ✅.

## 14. Requiring external account access
GA4 property ID 🔑 · LinkedIn company page 🔑 · Directory profiles (Clutch/DesignRush) 🔑 · Google Business Profile eligibility 🔑 · Sanity Studio (AI-search fields added to `sanity/schemaTypes/post.js`, Studio not yet created) 🔑.

## 15. Outstanding issues
See `outstanding-issues.md`.

## 16. Recommended next 30 days
1. Publish the next 10 articles from the content plan (1 every 1–2 days), IndexNow-submit each.
2. Owner: LinkedIn company page + update founder headlines to mention Shahidex; then add to `site.socials`.
3. Owner: GA4 ID → mark `generate_lead` as key event.
4. Week 1 of January: first benchmark run; first AI referral report.
5. Replace demonstration case studies with one real, permission-cleared client story.
