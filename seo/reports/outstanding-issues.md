# Outstanding issues

| # | Item | Type | Owner action |
|---|---|---|---|
| 1 | No verified search volume, keyword difficulty or CPC | Requires external account | Connect Google Keyword Planner (Google Ads account) or Semrush/Ahrefs; import `keyword-master.csv`, fill the N/A columns |
| 2 | Google Trends: 5-year view and NL/IE/AE/NZ/CH/SE/DK/NO/SG + 11 remaining seed terms not collected (rate limited) | Not completed | Re-run in a fresh session; append to `trends-raw/` |
| 3 | Trends step-down across all terms mid-Jul (US/CA) / late-Sep (UK) 2026 looks like a data change | Needs verification | Re-check in 4–6 weeks before relying on recent direction |
| 4 | Domain not connected; `NEXT_PUBLIC_SITE_URL` must become `https://shahidex.com` | Requires owner | Connect domain in Vercel, set env, redeploy |
| 5 | Search Console & Bing Webmaster not verified; sitemap not submitted | Requires external account | Set `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION`, redeploy, verify, submit `/sitemap.xml` |
| 6 | GA4 / Clarity IDs not set → conversion events can't fire | Requires external account | Set `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_CLARITY_ID`; mark `generate_lead` and `consultation_booked` as key events in GA4 |
| 7 | Sanity not connected (schema files ready in `sanity/schemaTypes/`) | Requires external account | Create Sanity project, add schema + guarded publish action, migrate articles |
| 8 | 7 priority drafts await human review; 13 more first-wave briefs to draft | Requires human approval | Review in `/admin/preview/<slug>` and approve per editorial guidelines |
| 9 | 6 legacy blog posts are live but were never human-reviewed | Requires human approval | Review before domain launch; edit or unpublish |
| 10 | Admin calendar disabled in production until `ADMIN_USER`/`ADMIN_PASSWORD` set | Requires owner | Add both env vars in Vercel |
| 11 | No real named author/reviewer; social profile URLs empty | Requires owner | Add genuine person + LinkedIn to `authors.ts`; socials to `site.ts` |
| 12 | Attribution fields verified at DB level (SQL) but not via a real production form submission | Completed but not tested end-to-end | Submit a test enquiry on the live site after the domain is connected; delete it afterwards |
| 13 | Case studies are labelled demonstrations | Requires real evidence | Replace with permission-cleared client work |
| 14 | Core Web Vitals not field-measured (no traffic/CrUX yet) | Not completed | Check PageSpeed Insights + Search Console CWV after launch |
| 15 | Industry/blog photos are placeholders | Owner/asset | Supply images or enable AI Gateway credits |
| 16 | Known harmless React hydration warning (#418) on the custom 404 page | Minor | Low priority |
| 17 | German/French localisation | Deferred by design | Only after local research + native review |
