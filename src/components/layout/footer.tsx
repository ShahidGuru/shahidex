import Link from "next/link";
import { reviewedLocales } from "@/content/i18n";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./logo";
import { site } from "@/config/site";
import { BackToTop } from "./back-to-top";
import { CurrentYear } from "./current-year";
import { NewsletterForm } from "@/components/forms/newsletter-form";

const SocialIcon = ({ label }: { label: string }) => {
  const paths: Record<string, string> = {
    LinkedIn: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.84-2.05 3.8-2.05 4.06 0 4.8 2.67 4.8 6.15V21h-4v-5.5c0-1.3-.02-3-1.83-3-1.84 0-2.12 1.43-2.12 2.9V21H9z",
    YouTube: "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.4-1.6.5-3.2.5-4.8s-.1-3.2-.5-4.8ZM9.75 15.02V8.98L15.5 12z",
    X: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.36 5.77zm-1.08 16.2h1.7L7.4 4.7H5.57z",
  };
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d={paths[label] ?? ""} />
    </svg>
  );
};

export function Footer() {
  const socials = site.socials.filter((s) => s.href);
  const cols = [
    { title: "Quick Links", links: [{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { href: "/industries", label: "Industries" }, { href: "/solutions", label: "Solutions" }, { href: "/integrations", label: "Integrations" }, { href: "/pricing", label: "Pricing" }] },
    { title: "Resources", links: [{ href: "/resources", label: "Knowledge Centre" }, { href: "/resources/workflow-examples", label: "Workflow Examples" }, { href: "/resources/automation-roi-calculator", label: "ROI Calculator" }, { href: "/resources/n8n-templates", label: "Free n8n Templates" }, { href: "/blog", label: "Blog" }, { href: "/case-studies", label: "Case Studies" }, { href: "/portfolio", label: "Portfolio" }, { href: "/faq", label: "FAQs" }, { href: "/about", label: "About" }, { href: "/contact", label: "Contact" }] },
  ];

  return (
    <footer className="relative border-t border-line bg-navy-950">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky/60 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-48 w-2/3 -translate-x-1/2 rounded-full bg-electric/10 blur-3xl" />
      <div className="container-x relative grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.1fr_1.4fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">{site.description}</p>
          {socials.length > 0 && (
            <div className="mt-6 flex gap-2">
              {socials.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer" className="grid size-9 place-items-center rounded-lg bg-electric/90 text-white transition hover:-translate-y-0.5 hover:bg-sky">
                  <SocialIcon label={s.label} />
                </a>
              ))}
            </div>
          )}
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h2 className="text-sm font-semibold text-ink">{c.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-sky">
                    <span className="h-px w-0 bg-sky transition-all duration-300 group-hover:w-2" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h2 className="text-sm font-semibold text-ink">Contact Us</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li className="flex gap-2.5"><Mail className="mt-0.5 size-4 shrink-0 text-sky" /><a href={`mailto:${site.contact.email}`} className="hover:text-sky">{site.contact.email}</a></li>
            {site.contact.phone && <li className="flex gap-2.5"><Phone className="mt-0.5 size-4 shrink-0 text-sky" /><a href={`tel:${site.contact.phone}`} className="hover:text-sky">{site.contact.phone}</a></li>}
            <li className="flex gap-2.5"><MapPin className="mt-0.5 size-4 shrink-0 text-sky" />{site.contact.location}</li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-ink">Subscribe to Our Newsletter</h2>
          <p className="mt-2 mb-4 text-sm text-muted">Get the latest insights and updates.</p>
          <NewsletterForm source="footer" compact />
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-muted md:flex-row">
          <p>© <CurrentYear /> {site.name}. All rights reserved.</p>
          {reviewedLocales().length > 0 && (
            <nav aria-label="Languages" className="flex items-center gap-3">
              <span>English</span>
              {reviewedLocales().map((l) => (
                <Link key={l.code} href={`/${l.code}`} hrefLang={l.hrefLang} lang={l.code} className="hover:text-sky">{l.languageName}</Link>
              ))}
            </nav>
          )}
          <nav aria-label="Legal" className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-sky">Privacy Policy</Link>
            <span className="text-line">|</span>
            <Link href="/terms" className="hover:text-sky">Terms of Service</Link>
            <span className="text-line">|</span>
            <Link href="/cookie-policy" className="hover:text-sky">Cookie Settings</Link>
          </nav>
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
