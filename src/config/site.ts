/**
 * Central brand configuration.
 * Change the company name, contact details, socials and URLs here —
 * every component reads from this file.
 */
export const site = {
  name: "Shahidex",
  /** The wordmark is rendered as `nameStart` + highlighted `nameAccent`. */
  nameStart: "Shahid",
  nameAccent: "ex",
  tagline: "Intelligent Systems. Smarter Businesses.",
  category: "International AI Automation & Digital Systems Agency",
  description:
    "Shahidex is an AI automation agency for small and mid-sized service businesses: AI chatbots, AI receptionists, CRM and workflow automation that win more leads.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  logo: {
    mark: "/brand/logo-mark.png",
    full: "/brand/shahidex-logo-full.png",
  },
  contact: {
    // TODO(owner): replace with genuine contact details before launch.
    email: "hello@shahidex.com",
    phone: "", // leave empty to hide
    whatsapp: "923021855995", // international format, digits only
    location: "Serving clients worldwide — US, UK, Canada, Australia, Germany & France (remote-first)",
  },
  booking: {
    // Set NEXT_PUBLIC_CALENDLY_URL to embed real availability on /book-a-call.
    calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "",
    /** Google Calendar appointment schedule (30-min discovery call, Mon–Fri 2am–2pm PKT). */
    googleBookingUrl: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2kKZRqiAFWXImZHlOGOfZpEchZicGef01h--IBqQqRXzgs7OC1oelp5cAR5sSPKPHsZjy1kRkn",
    googleBookingShortUrl: "https://calendar.app.google/UMpGcDF43i38f4bk8",
  },
  socials: [
    // TODO(owner): add real profile URLs. Empty URLs are hidden.
    { label: "LinkedIn", href: "https://www.linkedin.com/company/shahidex/" },
    { label: "YouTube", href: "" },
    { label: "X", href: "" },
  ],
  /** Third-party business listings (used in Organization sameAs, not shown as footer icons). */
  listings: [
    { label: "Crunchbase", href: "https://www.crunchbase.com/organization/shahidex" },
  ],
  /** Public, verifiable founder details (from his own public profiles). */
  founder: {
    name: "Shahid Iqbal",
    role: "Founder",
    profiles: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/shahid-iqbal-freelancer" },
      // Contra profile removed 2026-12-16: contra.com/shahid_expert returns 404. Re-add when it is public again.
      { label: "Upwork", href: "https://www.upwork.com/freelancers/~01c5819082961915a8" },
      { label: "PeoplePerHour", href: "https://www.peopleperhour.com/freelancer/writing-translation/shahid-iqbal-ai-automation-expert-make-com-zzqaanjj" },
      { label: "Guru", href: "https://www.guru.com/freelancers/shahid-solutions" },
    ],
  },
  /** What Shahidex works on — used in Organization schema (knowsAbout) and the About page. */
  expertise: [
    "AI automation", "AI chatbot development", "AI agents", "AI receptionists", "CRM automation", "CRM integration",
    "Workflow automation", "Business process automation", "API integrations", "Website development", "SEO", "Shopify store development",
  ],
  markets: ["United States", "United Kingdom", "Canada", "Australia", "Germany", "France", "Italy", "United Arab Emirates", "Saudi Arabia", "Qatar", "Israel", "Worldwide"],
} as const;

export type Site = typeof site;
