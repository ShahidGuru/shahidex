import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./logo";
import { site } from "@/config/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { BackToTop } from "./back-to-top";
import { CurrentYear } from "./current-year";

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
    { title: "Services", links: services.slice(0, 6).map((s) => ({ href: `/services/${s.slug}`, label: s.title })) },
    { title: "Industries", links: industries.slice(0, 6).map((s) => ({ href: `/industries/${s.slug}`, label: s.name })) },
    {
      title: "Company",
      links: [
        { href: "/about", label: "About" },
        { href: "/pricing", label: "Pricing" },
        { href: "/case-studies", label: "Case Studies" },
        { href: "/portfolio", label: "Portfolio" },
        { href: "/blog", label: "Blog" },
        { href: "/contact", label: "Contact" },
      ],
    },
  ];

  return (
    <footer className="relative mt-24 border-t border-line bg-navy-950">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky/60 to-transparent" />
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.3fr_repeat(3,1fr)_1.2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">{site.description}</p>
          {socials.length > 0 && (
            <div className="mt-6 flex gap-2">
              {socials.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer" className="grid size-9 place-items-center rounded-lg border border-line bg-navy-800 text-muted transition hover:-translate-y-0.5 hover:border-sky hover:text-sky">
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
                  <Link href={l.href} className="text-sm text-muted transition-colors hover:text-sky">{l.label}</Link>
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
          <Link href="/contact" className="mt-6 inline-flex rounded-full border border-sky/40 px-4 py-2 text-sm font-semibold text-sky transition hover:bg-electric hover:text-white">
            Request a free automation audit
          </Link>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-muted md:flex-row">
          <p>© <CurrentYear /> {site.name}. All rights reserved.</p>
          <nav aria-label="Legal" className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-sky">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-sky">Terms</Link>
            <Link href="/cookie-policy" className="hover:text-sky">Cookie Policy</Link>
          </nav>
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
