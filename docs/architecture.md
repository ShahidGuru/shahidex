# Architecture

```
src/
  app/                 Routes (App Router). Server Components by default.
    api/leads          POST — validated lead intake → Supabase + n8n
    api/chat           POST — AI assistant (OpenAI) with rule-based fallback
    services|industries|solutions|blog/[slug]   Static pages from src/content
    sitemap.ts robots.ts not-found.tsx
  proxy.ts             Returns real 404s for unknown slugs
  components/
    layout/            Header, footer, providers (MotionConfig), consent/analytics
    home/              Homepage sections (hero, live demo, etc.)
    inner/             Shared inner-page parts, pricing tabs, legal layout
    chatbot/           Chat widget + inline consent lead form
    forms/             Contact form
    ui/                Buttons, icons, motion primitives, accordion
    seo/               JSON-LD renderer
  config/site.ts       Central brand configuration
  content/             Typed site content (to move to Sanity in Phase 2)
  lib/
    validation.ts      Zod schemas + transparent lead scoring
    security/          Rate limit, origin check
    supabase/server.ts Server-only PostgREST client (service role)
    automation/n8n.ts  Signed webhook sender with retries + idempotency
    ai/                Provider adapter, knowledge grounding, fallback
    seo.ts             Metadata + schema helpers
  services/lead-service.ts   New-enquiry pipeline
supabase/migrations    Schema + RLS
tests/                 Vitest unit tests, Playwright smoke script
```

**Key decisions**
- *Cache Components* is enabled (Next 16 default). Pages are prerendered; dynamic values (e.g. copyright year) use `"use cache"`.
- Secrets are only read in modules marked `server-only`, so importing them into client code fails the build.
- The chat assistant never reads CRM/admin data; it is grounded only in public site content.
- Content lives in TypeScript for Phase 1 so the site works with zero setup. When Sanity is added, move content there and delete the local copies (one source of truth).
