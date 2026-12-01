# AI search platform research

**Research date:** 2026-12-02 · Researcher: Claude (for Shahidex) · Method: official documentation only, read live on the date above. Where a page shows no absolute date, that is noted.

**Bottom line:** every platform we checked builds AI answers on top of normal web crawling and indexing. None asks for special AI files, AI-only markup or rewritten "AI content". The work that matters is the same as good SEO: let the right crawlers in, keep important content in plain HTML, define the business clearly, and publish original, accurate pages.

---

## 1. Google — AI Overviews, AI Mode (and Gemini grounding)

| Item | Finding |
|---|---|
| Sources | [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) (last updated 2025-12-10); [Optimizing for generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) (last updated 2026-07-10); [Creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content); [robots.txt intro](https://developers.google.com/search/docs/crawling-indexing/robots/intro); Firebase/Gemini API "Grounding with Google Search" docs |
| How it discovers | Googlebot crawling + the Google Search index. AI Overviews and AI Mode use "query fan-out" — several related searches across subtopics — and pick supporting pages from the index. |
| Crawler | Googlebot (Search). `Google-Extended` is a separate robots.txt token that controls use for Gemini training/grounding in Google's other systems; it is not used for Search ranking or inclusion. |
| Access requirement | Page must be indexed and eligible to show with a snippet. Google states there are **no additional requirements** for AI Overviews/AI Mode. |
| Eligibility | Same core ranking and quality systems as Search. Unique, first-hand content; clear structure; crawlable; good page experience; Search Console verified; site included in generative AI features in Search Console. |
| Owner controls | robots.txt (crawling), `noindex`, `nosnippet` / `data-nosnippet` / `max-snippet`, `Google-Extended` for Gemini grounding/training. |
| Cannot control | Whether an AI Overview appears, which pages are chosen, how answers are worded. |
| Measurement | Search Console Performance report ("Web" search type includes AI Overviews/AI Mode); Google mentions a Generative AI performance report. |
| Myths Google rejects | llms.txt, special AI markup or Markdown (not used by Google Search); "chunking" content; rewriting content for AI; buying/seeking inauthentic mentions; special AI schema. |
| Gemini API grounding | "Grounding with Google Search" does not use pages that disallow `Google-Extended`. |

**Implication for Shahidex:** keep Googlebot and `Google-Extended` allowed (default), keep Search Console healthy, focus on original content. Do not add AI-only files for Google.

## 2. OpenAI — ChatGPT search

| Item | Finding |
|---|---|
| Sources | [Publishers and developers FAQ](https://help.openai.com/en/articles/12627856-publishers-and-developers-faq) (shows "Updated 9 days ago", no absolute date); [Searching the web with ChatGPT](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) (shows "Updated 1 hour ago") |
| How it discovers | ChatGPT rewrites the user's question into search queries, sometimes using other search providers (Microsoft is referenced), and its own crawler. |
| Crawlers | **OAI-SearchBot** — used for ChatGPT search; sites that allow it can appear in summaries and snippets. **GPTBot** — used for model training; separate control. Search and training preferences are independent. |
| Access requirement | Do not block OAI-SearchBot in robots.txt; confirm host/CDN allows OpenAI's published searchbot IPs (`openai.com/searchbot.json`). |
| Owner controls | robots.txt per bot; `noindex` meta tag to keep a page out (crawler must be able to read the page to see it). |
| Cannot control | Placement ("Placement is not guaranteed"), which sources are cited. |
| Measurement | ChatGPT referral links automatically include `utm_source=chatgpt.com`, so they show in analytics. |

**Implication:** OAI-SearchBot must be allowed. GPTBot (training) is the owner's separate choice — currently allowed by the `*` rule.

## 3. Microsoft — Bing, Copilot and grounding

| Item | Finding |
|---|---|
| Source | [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a) (read in-browser on 2026-12-02; no date shown) |
| How it discovers | Bing search, Copilot and the grounding API share one crawl/index foundation. Discovery via **IndexNow**, XML sitemaps, crawlable internal links and external links. |
| Crawler | Bingbot. |
| Access requirement | Don't block Bingbot; avoid hiding critical content behind client-side rendering. |
| Eligibility for grounding/citations | Standalone, verifiable content; explicit facts; clear, consistent entity names; one topic per URL; key information early; accurate and up to date; accurate structured data. |
| Owner controls | `noindex` (keeps a URL out of search, Copilot and grounding); `nosnippet`/`data-nosnippet` (may limit citation quality); **`noarchive` prevents use in Copilot responses and grounding**; **`nocache` limits Copilot to URL/title/snippet**. |
| Abuse list | Cloaking, link schemes, duplicate content, scraped content, keyword stuffing, mass auto-generated content, misleading structured data, **prompt injection aimed at AI systems**. |
| Measurement | Bing Webmaster Tools: impressions, indexing, and (per Bing) visibility can appear as citations without clicks. |

**Implication:** never use `noarchive`/`nocache` on public pages; implement **IndexNow** to notify Bing of new/updated URLs; keep entity naming consistent.

## 4. Perplexity

| Item | Finding |
|---|---|
| Sources | [Perplexity Crawlers](https://docs.perplexity.ai/guides/bots) / [PerplexityBot](https://docs.perplexity.ai/docs/perplexitybot); Perplexity technical FAQ on robots.txt |
| Crawlers | **PerplexityBot** — automated crawling for search results; respects robots.txt; full UA `Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)`. **Perplexity-User** — fetches pages on a user's request and generally ignores robots.txt. |
| Access requirement | Perplexity recommends allowing PerplexityBot and its published IP ranges (`perplexity.com/perplexitybot.json`). States content is not used for foundation-model pre-training. |
| Note | Independent reports (Cloudflare, Aug 2025) alleged undeclared crawling by Perplexity; Perplexity says it now complies with robots.txt. Treat as context, not a reason to change settings. |

## 5. IndexNow

| Item | Finding |
|---|---|
| Source | [IndexNow documentation](https://www.indexnow.org/documentation) |
| How | Host a key file `/{key}.txt` at the site root containing the key; submit `GET https://<engine>/indexnow?url=…&key=…` or `POST /indexnow` JSON `{host, key, urlList[]}` (≤10,000 URLs). Participating engines share submissions. |
| Responses | 200 ok · 202 accepted, key validation pending · 400 bad format · 403 key invalid · 422 URL/host mismatch · 429 too many requests. |
| Limits | Submission ≠ indexing or citation. |

## 6. llms.txt

Google says Search does not use llms.txt (no help, no harm). None of OpenAI, Bing or Perplexity documents llms.txt as an input for search or citation. **Decision:** not implemented. Revisit only if an official platform documents support; it would add maintenance (must mirror site content) for no documented benefit.

## Myths we will not act on

- "Add AI schema / AI meta tags to get into AI Overviews" — no such requirement (Google, Bing).
- "Split pages into tiny chunks for AI" — Google says not needed.
- "Mass-produce pages for every question" — scaled content abuse (Google), auto-generated content at scale (Bing).
- "Seed brand mentions / fake reviews" — spam policies on both.
- Hidden text or instructions aimed at AI crawlers — cloaking / prompt injection (Bing explicitly penalises).
