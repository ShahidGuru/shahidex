# Shahidex — AI Automation Agency Website

Next.js 16 (App Router, TypeScript strict, Tailwind CSS v4, Motion) website for **Shahidex — Intelligent Systems. Smarter Businesses.**

## Quick start

```bash
npm install
cp .env.example .env.local   # everything is optional for local development
npm run dev                  # http://localhost:3000
```

The site runs fully without any credentials. Integrations that aren't configured show an honest "not connected yet" state instead of pretending to work:

| Without credentials | Behaviour |
|---|---|
| No Supabase / n8n | Contact & chat forms validate, then tell the visitor to email you |
| No OpenAI key | Chat assistant runs in rule-based "quick-answer" mode, grounded in site content |
| No Calendly URL | `/book-a-call` shows an enquiry form instead of fake availability |
| No GA4 / Clarity IDs | No analytics and no cookie banner |

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build && npm start` | Production build + server |
| `npm run typecheck` | TypeScript strict check |
| `npm run lint` | ESLint |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | Browser smoke tests against a running server (`BASE_URL=http://localhost:3000`) |

## Where to edit things

| What | File |
|---|---|
| Company name, contact email, socials, WhatsApp | `src/config/site.ts` |
| Colours, fonts, animation keyframes | `src/app/globals.css` (`@theme`) |
| Services / industries / solutions copy | `src/content/services.ts`, `industries.ts`, `solutions.ts` |
| Pricing, FAQs, demo projects, starter blog posts | `src/content/site-content.ts` |
| Logo | `public/brand/` (mark), `src/app/icon.png` (favicon) |

## Animations

All motion respects `prefers-reduced-motion` (via `MotionConfig reducedMotion="user"` + a CSS override).

- **Hero** — word-by-word blur reveal, shimmering gradient headline, rotating 3D "AI" cube, orbit rings, animated wires with travelling data pulses, floating tool tiles, mouse parallax across three depth layers
- **Live demo** — auto-playing simulated conversations (book / learn / quote) with typing indicator, an automation pipeline that ticks step by step, and a success card with a drawn checkmark; visitors can click scenarios
- **Cards** — cursor-following glowing borders + subtle 3D tilt (`SpotlightCard`)
- **Scroll** — staggered reveals, a process line that draws on scroll, top scroll-progress bar, back-to-top ring
- **Navigation** — sliding active pill (shared layout animation), animated mega-menus, animated mobile drawer
- **Pricing** — animated tabs and count-up prices
- **Final CTA** — rotating conic-gradient border

See `docs/` for architecture, deployment and integration guides, and `DEVELOPMENT_PROGRESS.md` for feature status.
