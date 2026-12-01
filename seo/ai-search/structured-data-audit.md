# Structured data audit

**Date:** 2026-12-02 · Rule: markup only describes visible content; no ratings, reviews, awards or addresses.

| Page type | Types emitted | Change made | Notes |
|---|---|---|---|
| All pages (layout) | Organization, WebSite | Added `@id`, description, `knowsAbout`, founder Person (`sameAs` LinkedIn/Contra), contactPoint; WebSite `publisher` → Organization | Founder details visible on /about |
| Breadcrumbed pages | BreadcrumbList | none | Emitted by `PageHero` |
| /about | AboutPage | **New**, `about` → Organization | |
| Service pages | Service (+ Offer per package), FAQPage | none (FAQs extended in content → schema updates automatically) | Offers match visible prices |
| Industry / solution pages | FAQPage etc. | none | |
| Blog articles | BlogPosting (author Organization unless a real Person author is configured), FAQPage | none | Reviewer shown visibly; no fake Person author |
| /resources | CollectionPage with `hasPart` BlogPosting list | **New** | |
| /resources/workflow-examples | Article | **New** | Content labelled illustrative |
| /resources/automation-roi-calculator | WebApplication (free) | **New** | |

**Not added (deliberately):** AggregateRating/Review (no verified reviews on site), LocalBusiness/PostalAddress (remote business, no public address), any "AI-specific" schema (Google and Bing say none is needed).

**Validation:** JSON-LD parsed without errors for all 79 URLs by `scripts/seo-crawl.mjs` (local build, 2026-12-02). Owner action: spot-check key URLs in Google's Rich Results Test.
