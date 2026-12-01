# Launch checklist (custom domain)

- [x] Connect `shahidex.com` in Vercel (apex canonical; `www` → 308 → apex) — done 2026-12-01
- [x] Set `NEXT_PUBLIC_SITE_URL=https://shahidex.com` and redeploy; confirm canonicals and sitemap use it
- [ ] Confirm the custom domain is **not** behind Vercel deployment protection (`*.vercel.app` stays protected)
- [ ] `curl -I https://shahidex.com/robots.txt` and `/sitemap.xml` return 200
- [ ] Set `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` → redeploy → verify both → submit sitemap
- [ ] Set `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_CLARITY_ID`; mark `generate_lead`, `consultation_booked` as GA4 key events; link GA4 ↔ Search Console
- [ ] Set `NEXT_PUBLIC_CALENDLY_URL` so `consultation_booked` can fire
- [x] Set `ADMIN_USER` / `ADMIN_PASSWORD` for `/admin/content`
- [ ] Human-review the 6 legacy posts and the first 7 drafts; publish approved ones gradually
- [ ] Add a real author/reviewer and social profiles
- [ ] Submit one real test enquiry; check Supabase `shahidex.leads` shows first_landing_page/referrer/UTMs; delete it
- [ ] Run `node scripts/seo-crawl.mjs https://shahidex.com` (expect 0 broken, 0 issues)
- [ ] Validate a service page and an article in Google's Rich Results Test and the Schema.org validator
- [ ] Check PageSpeed Insights (mobile) for home, one service page, one article
- [ ] Create LinkedIn company page + directory listings with identical NAP/brand details
