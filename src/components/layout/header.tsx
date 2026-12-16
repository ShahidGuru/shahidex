"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./logo";
import { SearchDialog } from "./search-dialog";
import { AccountButton } from "@/components/auth/account-button";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { solutions } from "@/content/solutions";
import type { IconKey } from "@/content/types";

type MenuItem = { href: string; label: string; icon?: IconKey; text?: string };
type MenuGroup = { title?: string; items: MenuItem[] };
type NavEntry = { label: string; href: string; groups?: MenuGroup[]; cols?: string; width?: string; extra?: MenuItem };

const svc = (pillar: string) =>
  services.filter((s) => s.pillar === pillar).map((s) => ({ href: `/services/${s.slug}`, label: s.title, icon: s.icon as IconKey, text: s.short }));

const nav: NavEntry[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    cols: "grid-cols-3",
    width: "w-[1000px]",
    groups: [
      { title: "AI Automation", items: svc("automation") },
      { title: "AI Chatbots & Agents", items: svc("chatbots") },
      { title: "CRM & Sales", items: svc("crm") },
      { title: "Software setup", items: [...svc("software").slice(0, 6).map((x) => ({ ...x, text: undefined })), { href: "/services#software", label: `All ${services.filter((s) => s.pillar === "software").length} software services →`, icon: "plug" as IconKey }] },
      { title: "Education", items: svc("education").map((x) => ({ ...x, text: undefined })) },
      { title: "Other services", items: svc("web").map((x) => ({ ...x, text: undefined })) },
    ],
    extra: { href: "/integrations", label: "Platforms & Integrations", icon: "plug", text: "n8n, Zapier, Make, OpenAI, HubSpot, GoHighLevel and more" },
  },
  { label: "Industries", href: "/industries", cols: "grid-cols-2", width: "w-[560px]", groups: [{ items: [...industries.map((s) => ({ href: `/industries/${s.slug}`, label: s.name, icon: s.icon })), { href: "/industries/education", label: "Education", icon: "school" as IconKey }] }] },
  { label: "Solutions", href: "/solutions", cols: "grid-cols-2", width: "w-[680px]", groups: [{ items: solutions.map((s) => ({ href: `/solutions/${s.slug}`, label: s.name, icon: s.icon, text: s.short })) }] },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Templates", href: "/resources/n8n-templates" },
  { label: "Pricing", href: "/pricing" },
  {
    label: "About",
    href: "/about",
    cols: "grid-cols-1",
    width: "w-[340px]",
    groups: [
      {
        items: [
          { href: "/about", label: "About Shahidex", icon: "briefcase", text: "Who we are and how we work" },
          { href: "/faq", label: "FAQ", icon: "headset", text: "Answers to common questions" },
          { href: "/contact", label: "Contact", icon: "chat", text: "Talk to our team" },
        ],
      },
    ],
  },
];

const allItems = (n: NavEntry) => [...(n.groups?.flatMap((g) => g.items) ?? []), ...(n.extra ? [n.extra] : [])];

function MenuLink({ it, onClick }: { it: MenuItem; onClick?: () => void }) {
  return (
    <Link href={it.href} onClick={onClick} className="group flex min-w-0 items-center gap-2.5 rounded-lg px-2.5 py-2 transition-colors hover:bg-white/[0.06]">
      {it.icon && (
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-electric/15 text-sky transition-colors group-hover:bg-electric group-hover:text-white">
          <Icon name={it.icon} className="size-4" />
        </span>
      )}
      <span className="min-w-0">
        <span className="block truncate text-[13px] font-semibold leading-tight text-ink">{it.label}</span>
        {it.text && <span className="mt-0.5 block truncate text-[11.5px] leading-snug text-muted">{it.text}</span>}
      </span>
    </Link>
  );
}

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
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-5 md:px-8">
        <div className="shrink-0">
          <Logo />
        </div>

        <nav aria-label="Main" className="relative hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex 2xl:gap-2" onMouseLeave={() => setOpen(null)}>
          {nav.filter((n) => n.href !== "/").map((n) => (
            <div key={n.label} onMouseEnter={() => setOpen(n.groups ? n.label : null)}>
              <Link
                href={n.href}
                aria-expanded={n.groups ? open === n.label : undefined}
                onFocus={() => setOpen(n.groups ? n.label : null)}
                className={`relative flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[13.5px] font-medium 2xl:px-3.5 2xl:text-sm transition-colors ${isActive(n.href) ? "text-white" : "text-muted hover:text-ink"}`}
              >
                {isActive(n.href) && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-electric/90 shadow-[0_0_20px_-4px_rgba(40,123,255,0.9)]" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                {n.label}
                {n.groups && <ChevronDown className={`size-3.5 transition-transform ${open === n.label ? "rotate-180" : ""}`} aria-hidden />}
              </Link>

              <AnimatePresence>
                {n.groups && open === n.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.18 }}
                    className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 ${n.width} max-w-[calc(100vw-32px)]`}
                  >
                    <div className="flex max-h-[calc(100dvh-110px)] flex-col overflow-hidden rounded-2xl border border-line bg-[#0a1830] shadow-2xl shadow-black/60 ring-1 ring-white/5">
                      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-2.5">
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{n.label}</span>
                        <Link href={n.href} className="inline-flex items-center gap-1 rounded-full bg-electric/15 px-3 py-1 text-xs font-semibold text-sky transition-colors hover:bg-electric hover:text-white">
                          View all {n.label.toLowerCase()} →
                        </Link>
                      </div>
                      <div className={`grid gap-x-3 gap-y-1 overflow-y-auto overscroll-contain p-3 ${n.cols}`}>
                        {n.groups.map((g, gi) =>
                          g.title ? (
                            <div key={gi} className="min-w-0">
                              <p className="px-2.5 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-sky/80">{g.title}</p>
                              <div className="grid grid-cols-[minmax(0,1fr)] gap-0.5">{g.items.map((it) => <MenuLink key={it.href} it={it} />)}</div>
                            </div>
                          ) : (
                            g.items.map((it) => <MenuLink key={it.href} it={it} />)
                          ),
                        )}
                      </div>
                      {n.extra && (
                        <div className="border-t border-line p-2">
                          <MenuLink it={n.extra} />
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <span className="max-[359px]:hidden">
            <SearchDialog />
          </span>
          {/* On phones, Sign in lives in the menu drawer; the header shows Book a call instead. */}
          <span className="hidden sm:block">
            <AccountButton />
          </span>
          <Link
            href="/book-a-call"
            className="whitespace-nowrap rounded-full bg-electric px-3 py-2 text-[12.5px] font-semibold text-white shadow-[0_0_20px_-6px_rgba(40,123,255,0.9)] transition hover:bg-electric/90 sm:hidden"
          >
            Book a call
          </Link>
          <span className="hidden sm:block">
            <ButtonLink href="/book-a-call" arrow className="whitespace-nowrap">
              Book a Call
            </ButtonLink>
          </span>
          <button
            className="grid size-10 place-items-center rounded-full border border-line text-ink sm:size-11 xl:hidden"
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
                  {n.groups ? (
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
                              {allItems(n).map((it) => (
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
              <AccountButton variant="drawer" />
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
