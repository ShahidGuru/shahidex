# Technical SEO audit — Shahidex (Phase 1)

**Date:** 2026-12-01 · **Method:** code review + automated crawl (`scripts/seo-crawl.mjs`) of a production build (`next build && next start`). Full JSON: `seo/reports/crawl-report.json` (overwritten on each run — re-run to compare).

## Baseline (before SEO work)

| Check | Result |
|---|---|
| Framework | Next.js 16.4 App Router, Cache Components, React Server Components, Tailwind v4 |
| CMS | **Sanity is not connected** (no project ID). Content lives in typed TS modules under `src/content/`. |
| Database | Supabase, isolated `shahidex` schema, RLS on, writes via secret-gated RPCs |
| Crawled URLs | 42 (all from sitemap) — 42 × HTTP 200 |
| Broken internal links | 0 |
| Duplicate titles / descriptions | 0 / 0 |
| Pages with ≠1 `<h1>` | 0 |
| Invalid JSON-LD | 0 (Organization, WebSite, BreadcrumbList, Service, FAQPage, BlogPosting present) |
| Canonicals | present on every page, self-referencing |
| robots.txt | allows all; disallows `/api/`, `/admin/`; references sitemap |
| Sitemap | dynamic (`src/app/sitemap.ts`) |
| Unknown URLs | return 404 (via `src/proxy.ts` rewrite) |
| Open Graph / Twitter | present via `pageMetadata()`; one generic OG image (logo) for all pages |
| Trailing slash | Next default (no trailing slash, 308 redirect from slash variant) — kept as the single policy |
| Security headers | CSP-adjacent headers, `poweredByHeader:false` |
| Fonts | self-hosted (Geist, Sora) — no render-blocking third-party font requests |
| Analytics | GA4 + Clarity, consent-gated |

## Issues found

| # | Issue | Severity | Fix |
|---|---|---|---|
| 1 | 7 industry descriptions 177–211 chars; `/industries` 177 chars (truncated in SERPs) | Low | Shorten to ≤160 — Phase 7 |
| 2 | 2 titles > 65 chars (`/solutions`, one blog post) | Low | Shorten — Phase 7 |
| 3 | `/portfolio` is an orphan (no internal link from another page) | Medium | Link from footer/about — Phase 11 |
| 4 | URL architecture does not match the strategy (e.g. `/services/ai-business-automation`, solution `/solutions/ai-receptionist` competes with the receptionist service intent, no workflow/CRM-integration/API pages, no `/integrations/*`) | High | New architecture + 301s — Phase 8 |
| 5 | No author/reviewer entities, no `Person` schema, `BlogPosting` lacks author and `dateModified` differs from published only when set | Medium | Author model + schema — Phase 9 |
| 6 | No editorial workflow — every post in `blogPosts` is live | High (given Google's Oct 2026 "critical to manually fact-check AI content" guidance) | Status field; only `Published` renders — Phase 9 |
| 7 | Lead capture stores the *form* page as `landing_page`, not the first-touch landing page; no referrer, `utm_term`, `utm_content`, or "current tools" | Medium | First-touch attribution + new columns — Phase 13 |
| 8 | No Search Console / Bing verification tags | Medium (external) | Env-driven verification meta — Phase 13 |
| 9 | `NEXT_PUBLIC_SITE_URL` points at the vercel.app host until the domain is connected; canonicals/sitemap follow the env var | High at launch | Set to `https://shahidex.com` when DNS is live (launch checklist) |
| 10 | Vercel SSO protection blocks crawlers on `*.vercel.app` | Info | Fine pre-launch; the custom domain is excluded from protection |
| 11 | Social profile URLs empty → `sameAs` empty (weak entity signals) | Medium (owner) | Owner to add real LinkedIn/X/YouTube |
| 12 | One shared OG image for all URLs | Low | Per-section OG images later |
