# AEO / GEO strategy (answer engines & AI search)

We do not promise inclusion in Google AI Overviews, AI Mode, Bing, ChatGPT search or Perplexity. We make pages easy to understand, quote and verify.

## Implemented
- **Direct answers:** every service, solution and integration page has a "Quick answer" block (question as H2, 40–80-word self-contained answer) directly under the hero. Every drafted article has a "Short answer" block.
- **Question-based headings and visible FAQs** with FAQPage JSON-LD only where the FAQs are visible (FAQ rich results are not expected; schema is kept accurate).
- **Comparison tables** in HTML (not images) on comparison articles.
- **Sources:** each article ends with "Sources and references" linking to primary documentation; dated statistics are labelled with their date (e.g. the 2016 missed-call study).
- **Entity consistency:** Organization schema (name, URL, logo, slogan, email, areaServed); identical brand name/tagline across pages. Independent-agency disclaimers on platform pages (no implied partnerships).
- **Authorship:** BlogPosting with author/publisher/dateModified; Person schema switches on only when a real, named author is configured (`src/content/articles/authors.ts`).
- **Crawlability:** server-rendered HTML, no client-only content for answers, clean sitemap, robots allows AI/search crawlers by default.

## Owner actions that matter most
1. Add a real named author/reviewer with LinkedIn profile (E-E-A-T, Person `sameAs`).
2. Add real social profiles to `src/config/site.ts` (Organization `sameAs`).
3. Create consistent listings (LinkedIn company page, Clutch/DesignRush/GoodFirms, Contra profile) with identical name, URL and description.
4. Replace demo case studies with genuine, permission-cleared ones as soon as they exist.

## Monitoring
Manually test priority questions monthly in Google (AI Overviews), Bing Copilot, ChatGPT search and Perplexity; record whether Shahidex is cited in `seo/reports/` — record only what was observed.
