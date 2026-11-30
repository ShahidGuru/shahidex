# Shahidex SEO strategy

**Goal:** qualified enquiries from business owners actively looking for automation help, not raw traffic.
**Positioning:** an independent, implementation-first AI automation agency for small and medium service businesses in English-speaking markets, focused on industries where a missed call or slow follow-up costs real money.

## 1. What the research says (Dec 2026)
- "AI automation" is the head term in every English market we measured; "AI agents" is the fastest-growing topic (≈4× Dec 2025→Jun 2026, US).
- "AI automation agency" has very low relative search interest; problem- and industry-led searches ("AI receptionist for dental office", "automated lead follow-up") are where buyers with intent show up.
- n8n has roughly twice Zapier's relative search interest in the US and is the top related query for German "KI Automatisierung" → n8n implementation is a differentiator worth leading with.
- Commercial SERPs ("custom AI chatbot OpenAI", "CRM automation HubSpot GoHighLevel") are dominated by Fiverr/Upwork/Contra gigs and vendor-biased lists → there's room for trustworthy, process-led agency pages with transparent pricing.
- Competitors with thin/duplicated content (near-duplicate AI receptionist posts, 700-city doorway pages) are vulnerable to Google's spam and helpful-content systems; we win by doing the opposite.

Full evidence: `seo/research/`. Volumes/KD/CPC are **N/A** until a keyword tool is connected.

## 2. Site architecture (implemented)
| Layer | URLs | Role |
|---|---|---|
| Services (pillars) | 9 × `/services/*` | Transactional/commercial intent; each owns one keyword cluster |
| Solutions | 10 × `/solutions/*` | Problem-led commercial intent |
| Industries | 10 × `/industries/*` | Vertical intent; each has a sourced statistic |
| Integrations | 10 × `/integrations/*` | Platform-led intent ("n8n automation services"); independent-agency disclaimer |
| Blog | `/blog/*` (120 planned) | Informational → commercial support content; one primary service per article |

Rules: one URL per search intent (see `keyword-clusters.csv`), 301 for every moved URL, no city/country doorway pages, no trailing slash, self-referencing canonicals.

Industry decision: the prompt's list (healthcare, beauty salons, consulting…) was reconciled with the earlier research-backed set. We kept Dental, Law, Real Estate, Home Services, Med Spas & Aesthetic Clinics (covers beauty clinics), Auto Repair and Insurance, and **added Accounting Firms, Marketing Agencies and E-commerce**. "Healthcare" redirects to Dental (temporary 302) rather than creating a thin duplicate; "Consulting" and "Beauty salons" redirects from the earlier consolidation remain.

## 3. Content strategy
- 120 briefs in 12 clusters (`seo/content/article-briefs.csv`), de-cannibalised (retargeted #4, #9, #34, #76, #102, #104; #117 is the hub for #61–63).
- Publish 20 high-priority articles first (Weeks 2–4), then 20–25 per month — never all at once.
- Every article: direct answer in the first 40–80 words, key takeaways, original angle, sources, FAQs, one service CTA, human review.

## 4. Conversion
Primary CTA "Book a Free Discovery Call"; secondary "Discuss Your Automation Project"; article-specific CTAs per cluster. Lead form captures service, country, budget, current tools, business challenge and first-touch attribution. Pricing page offers Contra checkout links per package once configured.

## 5. Measurement
GA4 + Clarity (consent-gated) with events: `generate_lead`, `book_call_click`, `consultation_booked`, `calendly_click`, `begin_checkout`, `sign_up`, `email_click`, `phone_click`. Search Console and Bing verification via env vars. Leads in Supabase carry first-touch landing page, referrer host and full UTMs, so organic leads can be attributed to the landing article.

## 6. KPIs (report only measured values)
Organic sessions to commercial pages · Search Console impressions/clicks/CTR/position by page and country · lead form conversion rate by landing page · consultations booked · qualified leads (score ≥ threshold) from organic.
