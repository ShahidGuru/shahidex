# AI search technical audit

**Date:** 2026-12-02 · Method: local production build crawled with `scripts/seo-crawl.mjs` (79 URLs) + live checks on shahidex.com.

| Check | Result | Action |
|---|---|---|
| HTTP status | 79/79 sitemap URLs return 200; unknown slugs return real 404 (proxy) | — |
| Rendering | H1, body text and JSON-LD present in initial HTML (server/static rendering) on every template | — |
| Titles | 4 titles over ~65 chars found → shortened (Knowledge Centre, workflow examples, ROI calculator, AI receptionist article) | Fixed |
| Meta descriptions | Present on all pages; no duplicates | — |
| Canonicals | Self-referencing; www → apex 308 | — |
| Headings | One H1 per page; About H1 changed from tagline to "About Shahidex" (clear entity) | Fixed |
| Internal links | 0 broken, 0 orphans; new hub links articles ↔ services; header "Resources" and footer links added | Done |
| Sitemap | 79 URLs incl. 3 new resource pages; articles carry `lastModified` | Done |
| robots.txt | Allows all crawlers except /api, /admin | — |
| Meta robots | No `noindex`, `noarchive` or `nocache` on public pages | — |
| Duplicate content | None detected (no duplicate titles/descriptions) | — |
| Images | Descriptive alt text on stock photos; diagrams are HTML text, not images | — |
| Main content hidden? | No — answers are in text; calculator explains its formula in text | — |
| JavaScript | Interactive parts (calculator, chat) are enhancements; content works without them | — |
| IndexNow | Key file live; `/api/indexnow` submitted 79 URLs → HTTP 202 (accepted, key validation pending) on 2026-12-02 | Done |
| llms.txt | Not implemented (no documented platform support; Google says unused) | Decision |
| Core Web Vitals | Not field-measured yet (no CrUX data) | Check after traffic |
