# Outstanding issues

| # | Item | Type | Owner action |
|---|---|---|---|
| 1 | No verified search volume, keyword difficulty or CPC | Requires external account | Connect Google Keyword Planner (Google Ads account) or Semrush/Ahrefs; import `keyword-master.csv`, fill the N/A columns |
| 2 | Google Trends: 5-year view and NL/IE/AE/NZ/CH/SE/DK/NO/SG + 11 remaining seed terms not collected (rate limited) | Not completed | Re-run in a fresh session; append to `trends-raw/` |
| 3 | Trends step-down across all terms mid-Jul (US/CA) / late-Sep (UK) 2026 looks like a data change | Needs verification | Re-check in 4–6 weeks before relying on recent direction |
| 4 | ~~Domain not connected~~ | ✅ Done 2026-12-01 | shahidex.com live, www → apex 308 |
| 5 | ~~Search Console & Bing not verified~~ | ✅ Done 2026-12-01 | GSC domain property verified by DNS TXT (keep the record); sitemap read OK (64 URLs); indexing requested for home, pricing + 7 service pages. Bing verified by DNS CNAME; sitemap submitted |
| 6 | GA4 / Clarity IDs not set → conversion events can't fire | Requires external account | Set `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_CLARITY_ID`; mark `generate_lead` and `consultation_booked` as key events in GA4 |
| 7 | Sanity not connected (schema files ready in `sanity/schemaTypes/`) | Requires external account | Create Sanity project, add schema + guarded publish action, migrate articles |
| 8 | ✅ 8 priority articles approved by owner and published 2026-12-01; 12 more first-wave briefs to draft | Requires human approval | Review in `/admin/preview/<slug>` and approve per editorial guidelines |
| 9 | 6 legacy blog posts are live but were never human-reviewed | Requires human approval | Review before domain launch; edit or unpublish |
| 10 | ~~Admin calendar disabled~~ | ✅ Done | ADMIN_USER/ADMIN_PASSWORD set in Vercel |
| 11 | No real named author/reviewer; social profile URLs empty | Requires owner | Add genuine person + LinkedIn to `authors.ts`; socials to `site.ts` |
| 12 | ~~Production form submission untested~~ | ✅ Done 2026-12-01 | Order + enquiry tested end to end on shahidex.com; test rows deleted |
| 13 | Case studies are labelled demonstrations | Requires real evidence | Replace with permission-cleared client work |
| 14 | Core Web Vitals not field-measured (no traffic/CrUX yet) | Not completed | Check PageSpeed Insights + Search Console CWV after launch |
| 15 | ~~Placeholder photos~~ | ✅ Done 2026-12-01 | 28 free Unsplash photos via `src/content/stock-photos.ts`; a file in /public at the same path overrides |
| 16 | Known harmless React hydration warning (#418) on the custom 404 page | Minor | Low priority |
| 17 | German/French localisation | Deferred by design | Only after local research + native review |
