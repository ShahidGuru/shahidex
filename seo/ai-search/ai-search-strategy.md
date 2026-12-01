# Shahidex AI search strategy (AEO / GEO)

**Date:** 2026-12-02 · Based on: `platform-research.md` (official Google, OpenAI, Bing, Perplexity docs)

## Principle

AI search engines (ChatGPT search, Google AI Overviews/AI Mode, Bing Copilot, Perplexity, Gemini) all build answers on top of crawling and indexing. There is no AI-only switch. Shahidex becomes *eligible* to be discovered and cited by being:

1. **Accessible** — crawlers allowed, content in server-rendered HTML, sitemap + IndexNow.
2. **Understandable** — one clearly defined entity ("Shahidex"), consistent facts, one topic per URL, key answer near the top.
3. **Trustworthy** — real founder identity, honest limitations, sourced numbers, no invented results.
4. **Original** — workflow examples, cost breakdowns, calculators and opinions competitors don't publish.
5. **Measurable** — Search Console, Bing Webmaster Tools, AI-referral classification on every lead/order, manual benchmark testing.

We make no promise of rankings, citations or recommendations.

## Positioning in AI answers

Target questions fall into five groups (see `benchmark-prompts.csv`, 74 prompts): discovery, commercial ("who can build…"), problem ("how do I stop losing leads"), technology ("n8n vs Zapier") and industry. Shahidex should have one strong page per question group — service pages for commercial questions, guides for informational ones, tools/examples for "show me" questions.

## Pillars and what we did

| Pillar | Action | Status |
|---|---|---|
| Access | Audit robots/WAF/BotID; IndexNow; Search Console + Bing verified; sitemaps submitted | Done (see crawler audit) |
| Entity | Organization schema with `@id`, description, `knowsAbout`, founder Person (`sameAs` LinkedIn + Contra), contactPoint; WebSite → publisher; AboutPage schema; About page rebuilt around plain facts | Done |
| Service pages | Added "Is it right for you?" (suitable for / what we need / honest limitations) to 6 core services; FAQs answering the prompt's required questions (documents, handoff, CRM, maintenance, assignment, data clean-up, monitoring, approvals) | Done |
| Knowledge Centre | `/resources` hub organised by topic + problem + service (no thin category pages) | Done |
| Original assets | `/resources/workflow-examples` (6 diagrammed workflows labelled illustrative, with AI role, human checkpoint, what can go wrong); `/resources/automation-roi-calculator` (transparent formula) | Done |
| Content | 13 published guides with answer-first structure, sourced figures and references | Ongoing (content plan) |
| Measurement | AI-referral classification in owner alerts + `shahidex.ai_referral_report` view; monitoring methodology | Done |

## Brand authority plan (genuine mentions only)

| Opportunity | Website | Audience | Relevance | Contribution | Requirements | Approach | Status |
|---|---|---|---|---|---|---|---|
| Contra profile & services | contra.com | Clients hiring freelancers/agencies | Owner already active (verified profile) | Link Shahidex site, list productised services | Accurate info only | Owner updates profile | To do (owner) |
| LinkedIn (founder + company page) | linkedin.com | SMB owners, partners | Entity consistency; sameAs | Create Shahidex company page; post practical how-tos | Real identity | Owner | To do (owner) |
| Clutch / DesignRush profile | clutch.co, designrush.com | Buyers comparing agencies | Directory lists are often summarised by AI tools | Accurate profile; real client reviews only | Verified reviews; some placements paid | Owner creates free profile | To do |
| Google Business Profile | google.com/business | Local/brand searches | Brand panel; Google recommends optimising business data | Only if eligible (service-area business without public address) | Must meet GBP guidelines | Owner decides | Evaluate |
| n8n / Make / Zapier community forums | community.n8n.io, community.make.com | Automation builders and buyers | Topical authority | Genuinely useful answers; disclose affiliation | No spam | Founder, 1–2 answers/week | To do |
| Guest tutorials / podcasts on SMB automation | relevant SMB/tech blogs | Business owners | Earned mentions | Practical tutorials (e.g. lead follow-up workflow) | Editorial standards | Pitch after 3–4 strong guides exist | Later |

Never: bought links, fake reviews, mass directory submissions, Reddit/forum spam, AI-generated "mentions".
