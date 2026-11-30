# Editorial guidelines

## Workflow (enforced in code)
Idea → Researching → Brief Approved → Drafting → Editorial Review → Fact Checking → SEO Review → Approved → **Published** → Needs Updating.

An article is public only when `status: "Published"` **and** `review.humanApproved: true` with a reviewer name (`src/content/articles/index.ts`, tested in `tests/unit/articles.test.ts`). The Sanity schema mirrors this with a guarded Publish action (`sanity/schemaTypes/actions.js`).

How to publish a draft today: open `/admin/content` → Preview → review against the checklist → in the article file set `status: "Published"`, `review: { humanApproved: true, reviewer: "Name", date: "YYYY-MM-DD" }` → commit → Vercel deploys.

## Writing rules
- Answer the query in the first 40–80 words; then go deep.
- Original angle required (recorded in `research.angle`): worked examples, decision tables, checklists, templates, honest limits.
- Never fabricate statistics, testimonials, client names, results or partnerships. Label hypothetical examples as illustrative.
- Cite primary sources for platform features, pricing, security, legal and technical claims; add the access date. Prefer linking to vendor pricing pages over quoting prices that change.
- Length follows intent (800–2,500 words); no padding.
- One primary service link per article; 1–3 other relevant internal links; natural anchor text.
- Spelling: British by default; use the searcher's phrasing in headings when it differs.
- Quotes from sources: short, attributed, rare.

## Pre-publication checklist
Keyword research ✓ · intent confirmed ✓ · competitor review ✓ · unique angle ✓ · original writing ✓ · claims fact-checked ✓ · sources ✓ · SEO title ≤ 60 ✓ · meta description ≤ 160 ✓ · single H1 ✓ · logical headings ✓ · images optimised + alt ✓ · internal links ✓ · service CTA ✓ · real FAQs ✓ · canonical ✓ · schema validated ✓ · mobile checked ✓ · no broken links ✓ · no keyword stuffing ✓ · human approval ✓.
Failing any item → stays in draft.
