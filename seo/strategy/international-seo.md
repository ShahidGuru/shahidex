# International SEO

## Launch: one English site, no country folders
- `https://shahidex.com` (no `/us/`, `/uk/` folders). `<html lang="en">`, Open Graph `en_US`.
- Rationale: one English page set can rank in US/UK/CA/AU/IE/NZ/AE/SG; splitting thin "country versions" would duplicate content and dilute authority.
- Target markets are stated on About/Contact and in Organization `areaServed` (US, UK, CA, AU) — not stuffed into body copy.
- Spelling: site copy uses British spelling (e.g. "enquiries", "optimisation") consistently; US terms ("inquiry", "appointment scheduling") appear naturally as secondary keywords in headings/FAQs where they're the dominant search phrasing. Pages written specifically for the US can use US spelling.

## Evidence by market (Google Trends, 12 months)
| Market | Finding | Implication |
|---|---|---|
| US | AI automation ≫ AI chatbot > workflow automation > CRM automation ≈ AI receptionist; n8n ≈ 2× Zapier | Lead with AI automation, n8n, AI agents |
| UK | Same order; NHS-related AI receptionist queries rising; "crm automation tools" +70% | Healthcare-practice receptionist + CRM tools guide |
| CA | Same order; Ontario/BC strongest | No separate content needed |
| AU | NSW/VIC strongest; "ringcentral ai receptionist" rising | Receptionist comparison content |
| DE | English "AI automation" ≫ "KI Automatisierung"; n8n top related | **Do not localise yet**; English n8n content serves DE |
| FR | "agent IA" strongest French term; "automatisation CRM" ≈ 0 | If localised later, lead with *agents IA* |
| NL, IE, AE, NZ, CH, SE, DK, NO, SG | Not measured (rate limited) | Measure before any localisation |

## Future localisation (only after local research + native review)
- URL pattern: `/de/…` and `/fr/…` with **translated slugs** (e.g. `/de/leistungen/ki-automatisierung`).
- Reciprocal `hreflang` (en, de, fr, x-default→en) on every translated pair; language-specific canonicals; per-locale sitemap entries with `xhtml:link` alternates.
- Next.js: add `alternates.languages` in `pageMetadata()`; keep untranslated pages out of the locale sitemap.
- Never publish machine translations without a native-speaker review.
