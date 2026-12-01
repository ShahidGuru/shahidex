# AI citation monitoring methodology

**Prompt set:** `benchmark-prompts.csv` (74 prompts: 38 global across discovery, commercial, problem, technology and industry; 36 country-specific for US, UK, CA, AU, DE, FR).

## Monthly test (first week of each month)

1. Use logged-out / fresh sessions where possible (no memory, no prior Shahidex conversation). Note the location setting.
2. Platforms: ChatGPT (search on), Google (AI Overview / AI Mode where shown), Bing Copilot, Perplexity, Gemini.
3. Ask each prompt once, exactly as written. Do **not** re-prompt to steer towards Shahidex.
4. Record in `citation-log.csv` (create on first run): date · platform · country/location · prompt id · Shahidex mentioned (Y/N) · Shahidex linked (Y/N) · cited URL · competitor brands shown · answer context (one line) · screenshot file.
5. Save screenshots where the platform's terms allow.

## Metrics (per platform, per month)

- Mention rate = prompts with a Shahidex mention ÷ prompts tested.
- Linked-citation rate = prompts citing a shahidex.com URL ÷ prompts tested.
- Cited URL frequency (which pages earn citations).
- Competitor mention frequency.

Compare only like-for-like sets (same prompts, same platforms). One appearance is not a trend; AI answers vary run to run. Keep this separate from Google organic rankings.

## Expectations
The site went live on its domain on 2026-12-01; citations, if they come, typically follow indexing and some external recognition. Early months may show zero — that is a baseline, not a failure.
