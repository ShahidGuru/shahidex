"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./logo";
import { SearchDialog } from "./search-dialog";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { solutions } from "@/content/solutions";
import type { IconKey } from "@/content/types";

type MenuItem = { href: string; label: string; icon?: IconKey; text?: string };
type NavEntry = { label: string; href: string; items?: MenuItem[] };

const nav: NavEntry[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", items: [...services.map((s) => ({ href: `/services/${s.slug}`, label: s.title, icon: s.icon as IconKey, text: s.short })), { href: "/integrations", label: "Platforms & Integrations", icon: "plug" as IconKey, text: "n8n, Zapier, Make, OpenAI, HubSpot, GoHighLevel and more." }] },
  { label: "Industries", href: "/industries", items: industries.map((s) => ({ href: `/industries/${s.slug}`, label: s.name, icon: s.icon })) },
  { label: "Solutions", href: "/solutions", items: solutions.map((s) => ({ href: `/solutions/${s.slug}`, label: s.name, icon: s.icon, text: s.short })) },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  {
    label: "About",
    href: "/about",
    items: [
      { href: "/about", label: "About Shahidex", icon: "briefcase", text: "Who we are and how we work." },
      { href: "/pricing", label: "Pricing", icon: "crm", text: "Clear starting prices for every service." },
      { href: "/portfolio", label: "Portfolio", icon: "plug", text: "Systems we've designed and built." },
      { href: "/faq", label: "FAQ", icon: "headset", text: "Answers to common questions." },
      { href: "/contact", label: "Contact", icon: "chat", text: "Talk to our team." },
    ],
  },
];

export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 12));
  // Close menus on navigation.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset UI state when the route changes
    setOpen(null);
    setMobile(false);
  }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-line/70 bg-navy-900/80 py-2.5 backdrop-blur-xl" : "border-b border-transparent py-4"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:rounded focus:bg-electric focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 md:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden min-w-0 items-center gap-0.5 xl:flex 2xl:gap-1" onMouseLeave={() => setOpen(null)}>
          {nav.map((n) => (
            <div key={n.label} className="relative" onMouseEnter={() => setOpen(n.items ? n.label : null)}>
              <Link
                href={n.href}
                aria-expanded={n.items ? open === n.label : undefined}
                onFocus={() => setOpen(n.items ? n.label : null)}
                className={`relative flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-medium 2xl:px-3.5 2xl:text-sm transition-colors ${isActive(n.href) ? "text-white" : "text-muted hover:text-ink"}`}
              >
                {isActive(n.href) && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-electric/90 shadow-[0_0_20px_-4px_rgba(40,123,255,0.9)]" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                {n.label}
                {n.items && <ChevronDown className={`size-3.5 transition-transform ${open === n.label ? "rotate-180" : ""}`} aria-hidden />}
              </Link>

              <AnimatePresence>
                {n.items && open === n.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className={`absolute top-full z-50 mt-3 rounded-2xl ${n.label === "About" ? "right-0" : "left-1/2 -translate-x-1/2"} border border-line bg-navy-800/95 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl ${n.label === "About" ? "w-[460px]" : n.items[0]?.text ? "w-[640px]" : "w-[440px]"}`}
                  >
                    <div className={`grid gap-1 ${n.items[0]?.text ? "grid-cols-2" : "grid-cols-2"}`}>
                      {n.items.map((it, i) => (
                        <motion.div key={it.href} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.025 }}>
                          <Link href={it.href} className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-navy-700">
                            {it.icon && (
                              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-electric/15 text-sky transition-colors group-hover:bg-electric group-hover:text-white">
                                <Icon name={it.icon} className="size-4.5" />
                              </span>
                            )}
                            <span>
                              <span className="block text-sm font-semibold text-ink">{it.label}</span>
                              {it.text && <span className="mt-0.5 line-clamp-2 block text-xs leading-snug text-muted">{it.text}</span>}
                            </span>
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                    <Link href={n.href} className="mt-2 block rounded-xl border-t border-line px-3 pt-3 text-xs font-semibold text-sky hover:text-ink">
                      View all {n.label.toLowerCase()} →
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <SearchDialog />
          <span className="hidden sm:block">
            <ButtonLink href="/book-a-call" arrow className="whitespace-nowrap">
              Book a Discovery Call
            </ButtonLink>
          </span>
          <button
            className="grid size-11 place-items-center rounded-full border border-line text-ink xl:hidden"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => setMobile((m) => !m)}
          >
            {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 64px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto border-t border-line bg-navy-900/98 backdrop-blur-xl xl:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex flex-col gap-1 py-6">
              {nav.map((n, i) => (
                <motion.div key={n.label} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  {n.items ? (
                    <>
                      <button
                        className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-lg font-semibold text-ink hover:bg-navy-800"
                        aria-expanded={mobileSection === n.label}
                        onClick={() => setMobileSection((s) => (s === n.label ? null : n.label))}
                      >
                        {n.label}
                        <ChevronDown className={`size-5 transition-transform ${mobileSection === n.label ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileSection === n.label && (
                          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                            <div className="grid gap-1 pb-2 pl-4">
                              <Link href={n.href} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-sky">All {n.label.toLowerCase()}</Link>
                              {n.items.map((it) => (
                                <Link key={it.href} href={it.href} className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-muted hover:bg-navy-800 hover:text-ink">
                                  {it.icon && <Icon name={it.icon} className="size-4 text-sky" />}
                                  {it.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link href={n.href} className={`block rounded-xl px-4 py-3.5 text-lg font-semibold ${isActive(n.href) ? "bg-electric/15 text-sky" : "text-ink hover:bg-navy-800"}`}>
                      {n.label}
                    </Link>
                  )}
                </motion.div>
              ))}
              <ButtonLink href="/book-a-call" arrow size="lg" className="mt-4">
                Book a Free Discovery Call
              </ButtonLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
