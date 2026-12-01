# Crawler access audit — shahidex.com

**Audit date:** 2026-12-02 · Hosting: Vercel (Next.js 16, mostly static/partial-prerendered pages) · DNS: Vercel · No Cloudflare.

## What was checked

| Layer | Finding | Evidence |
|---|---|---|
| robots.txt | `User-Agent: * / Allow: / / Disallow: /api/ / Disallow: /admin/` + sitemap line. No bot-specific blocks. | Fetched live 2026-12-02 |
| Sitemap | `https://shahidex.com/sitemap.xml`, 76 canonical URLs, `application/xml`, HTTP 200. | Fetched live |
| Vercel Firewall | No custom firewall rules; default platform protection only. | Vercel API `get_firewall_config` → "no custom firewall configuration" |
| Bot protection | Vercel BotID runs only on `/api/orders`, `/api/leads`, `/api/newsletter`, `/api/verify`, `/api/chat` (form/chat endpoints). Public pages are not challenged. | `src/instrumentation-client.ts`, `src/lib/security/bot.ts` |
| Rate limits | Only on API form endpoints. | `src/lib/security/*` |
| Geo-blocking | None. | Code + firewall config |
| Admin | `/admin/*` behind Basic auth and disallowed in robots.txt (intended). | `src/proxy.ts` |
| Meta robots / X-Robots-Tag | Absent on public pages (index, follow by default). `noarchive`/`nocache` not used anywhere (Bing guidance: these would block Copilot grounding). Unpublished drafts return 404. | Live fetch of 9 key URLs |
| Rendering | Main content (H1, body text, JSON-LD) present in the initial HTML response — no client-only rendering of core content. | Live fetch: H1 + JSON-LD found in raw HTML on all key templates |
| Canonicals | Self-referencing canonical on every page tested; www → apex 308 redirect. | Live fetch |

## Crawler access status

"Verified" means we have evidence the crawler actually fetched the site, not just that robots.txt allows it.

| Platform | Crawler | Access status | Blocked paths | Evidence / action |
|---|---|---|---|---|
| Google | Googlebot | **Verified** | `/api/`, `/admin/` (intended) | Search Console read the sitemap (Success, 64 URLs on 2026-12-01) and the URL Inspection live test passed before "Indexing requested" for 9 URLs. |
| Bing / Copilot | Bingbot | **Partly verified** | `/api/`, `/admin/` | Site verified in Bing Webmaster Tools (DNS) and sitemap accepted for processing 2026-12-01. Crawl not yet reported — re-check in BWT in a few days. IndexNow added (see implementation report). |
| OpenAI | OAI-SearchBot | **Unknown (allowed)** | `/api/`, `/admin/` | Allowed by robots.txt `*`; no WAF/IP blocking; no server-log evidence yet (Vercel request logs don't expose user agents in our plan). Action: check ChatGPT referrals (`utm_source=chatgpt.com`) monthly. |
| OpenAI | GPTBot (training) | Allowed by `*` | — | Owner's choice. Search visibility does not depend on GPTBot. Left unchanged. |
| Perplexity | PerplexityBot | **Unknown (allowed)** | `/api/`, `/admin/` | Allowed by robots.txt; no IP blocking. No log evidence yet. |
| Google | Google-Extended (Gemini grounding/training) | Allowed by `*` | — | Not a Search ranking signal; left allowed so Gemini grounding can use public pages. |

## Decisions

- **No robots.txt changes needed.** All documented search crawlers are already allowed; adding per-bot "Allow" lines would not change behaviour.
- **Did not open API or admin paths** — they are private by design.
- **Did not disable BotID or rate limits** — they protect forms only and do not affect page crawling.
- **IndexNow implemented** for faster Bing/partner discovery (key file + submit script).
