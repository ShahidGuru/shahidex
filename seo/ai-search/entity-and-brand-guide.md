# Entity and brand guide

Use these facts **exactly** everywhere (website, profiles, directories). Update here first, then everywhere else.

| Field | Canonical value | Source of truth |
|---|---|---|
| Name | **Shahidex** (one word, capital S) | `src/config/site.ts` |
| Website | https://shahidex.com | Vercel / Search Console |
| Tagline | Intelligent Systems. Smarter Businesses. | site.ts |
| One-line description | Shahidex designs intelligent AI systems that help growing businesses capture more leads, automate repetitive operations and manage their sales processes. | site.ts |
| Category | International AI automation & digital systems agency (remote-first) | site.ts |
| Services | AI automation, AI chatbot development, AI agents, AI receptionists, CRM automation, CRM integration, workflow automation, business process automation, API integrations, website development, SEO, Shopify store development | `services.ts` |
| Markets | Worldwide; focus US, UK, Canada, Australia, Germany, France — served remotely, **no local offices** | site.ts |
| Contact | hello@shahidex.com · WhatsApp +92 302 1855995 · contact form | site.ts |
| Founder | Shahid Iqbal — Founder · LinkedIn: linkedin.com/in/shahid-iqbal-freelancer · Contra: contra.com/shahid_expert · Upwork: upwork.com/freelancers/~01c5819082961915a8 · PeoplePerHour: peopleperhour.com/freelancer/…zzqaanjj · Guru: guru.com/freelancers/shahid-solutions | Provided by the owner 2026-12-02 |
| Logo | `/brand/logo-mark.png`, `/brand/shahidex-logo-full.png` | public/brand |

## Rules

- Never claim partnerships, certifications, awards, office addresses, employee/customer counts, revenue or years in business unless verified and approved.
- Technologies are listed as "tools we work with", never as partnerships.
- Case studies stay labelled **demonstration** until a real client approves publication.
- Workflow examples are labelled **illustrative**.
- Articles: author "Shahidex Editorial Team"; reviewer "Shahid Iqbal" only for articles he approved.

## Where the entity is expressed in code

- `organizationSchema()` in `src/lib/seo.ts` — `@id` `https://shahidex.com/#organization`, founder Person with `sameAs`, `knowsAbout`, contactPoint.
- `websiteSchema()` — `@id` `/#website`, publisher → organization.
- `/about` — AboutPage JSON-LD + "Shahidex in plain facts" list + founder section with `rel="me"` profile links.

## Owner to-do for consistency

1. Add "Founder, Shahidex — shahidex.com" to the LinkedIn and Contra headlines/websites.
2. Create a Shahidex LinkedIn company page; then add it to `site.socials` (it will flow into `sameAs`).
3. Use the same description on any directory profile.
