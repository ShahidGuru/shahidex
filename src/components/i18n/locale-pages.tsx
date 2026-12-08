import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarClock, Check, Mail, MessageCircle, Globe } from "lucide-react";
import { site } from "@/config/site";
import { getService } from "@/content/services";
import { servicePricing } from "@/content/service-pricing";
import { getLocale, isLocalizedService, languageAlternates, localizeDelivery, locales, LOCALIZED_SERVICES, type LocaleCode, type LocaleContent } from "@/content/i18n";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal, SpotlightCard, Stagger, StaggerItem } from "@/components/ui/motion";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl, faqSchema, pageMetadata } from "@/lib/seo";

/* ---------- metadata ---------- */

const landingAlternates = () => languageAlternates("/", (c) => `/${c}`);
const serviceAlternates = (slug: string) => languageAlternates(`/services/${slug}`, (c) => `/${c}/services/${slug}`);

export function localeLandingMetadata(code: LocaleCode): Metadata {
  const l = getLocale(code)!;
  return pageMetadata({
    title: l.landing.seoTitle,
    description: l.landing.metaDescription,
    path: `/${code}`,
    noindex: !l.reviewed,
    languages: l.reviewed ? landingAlternates() : undefined,
    locale: l.ogLocale,
  });
}

export function localeServiceMetadata(code: LocaleCode, slug: string): Metadata {
  const l = getLocale(code)!;
  if (!isLocalizedService(slug)) return {};
  const s = l.services[slug];
  return pageMetadata({
    title: s.seoTitle,
    description: s.metaDescription,
    path: `/${code}/services/${slug}`,
    noindex: !l.reviewed,
    languages: l.reviewed ? serviceAlternates(slug) : undefined,
    locale: l.ogLocale,
  });
}

export const localeServiceParams = () => LOCALIZED_SERVICES.map((slug) => ({ slug }));

/* ---------- shared bits ---------- */

const money = (n: number) => `$${n.toLocaleString("en-US")}`;
const waLink = `https://wa.me/${site.contact.whatsapp}`;

function LanguageBar({ l, enPath, localePath }: { l: LocaleContent; enPath: string; localePath: (c: LocaleCode) => string }) {
  return (
    <div className="container-x pt-28">
      <nav aria-label="Language" className="flex flex-wrap items-center gap-2 text-xs text-muted">
        <Globe className="size-4 text-sky" />
        <Link href={enPath} hrefLang="en" className="rounded-full border border-line px-3 py-1 hover:border-sky hover:text-ink">English</Link>
        {locales.map((x) => (
          <Link
            key={x.code}
            href={localePath(x.code)}
            hrefLang={x.hrefLang}
            aria-current={x.code === l.code ? "page" : undefined}
            className={`rounded-full border px-3 py-1 ${x.code === l.code ? "border-sky bg-electric/15 text-ink" : "border-line hover:border-sky hover:text-ink"}`}
          >
            {x.languageName}
          </Link>
        ))}
      </nav>
    </div>
  );
}

function Hero({ eyebrow, title, text, l, icon }: { eyebrow: string; title: string; text: string; l: LocaleContent; icon?: Parameters<typeof Icon>[0]["name"] }) {
  return (
    <section className="relative isolate overflow-hidden pb-12 pt-10 md:pb-16">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -left-32 -top-20 size-[460px] rounded-full bg-electric/20 blur-[110px]" />
      </div>
      <div className="container-x">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-sky">
          {icon && <Icon name={icon} className="size-4" />} {eyebrow}
        </p>
        <h1 className="mt-4 max-w-4xl text-balance font-display text-4xl font-bold leading-tight text-ink md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">{text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/book-a-call" size="lg" arrow>{l.ui.bookCallLong}</ButtonLink>
          <ButtonLink href="#preise" size="lg" variant="secondary">{l.ui.packages}</ButtonLink>
        </div>
      </div>
    </section>
  );
}

function Answer({ q, a }: { q: string; a: string }) {
  return (
    <section className="container-x pt-2">
      <div className="rounded-3xl border border-sky/25 bg-gradient-to-br from-electric/10 to-navy-800/60 p-6 sm:p-8">
        <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">{q}</h2>
        <p className="mt-3 max-w-4xl leading-relaxed text-ink/85">{a}</p>
      </div>
    </section>
  );
}

function Block({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="container-x scroll-mt-28 py-12">
      <Reveal><h2 className="text-balance text-2xl font-bold md:text-3xl">{title}</h2></Reveal>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Packages({ l, slugs }: { l: LocaleContent; slugs: string[] }) {
  return (
    <div className="space-y-8">
      {slugs.map((slug) => {
        const pk = servicePricing[slug];
        if (!pk || !isLocalizedService(slug)) return null;
        return (
          <div key={slug}>
            {slugs.length > 1 && <h3 className="mb-3 font-semibold text-ink">{l.services[slug].title}</h3>}
            <div className="grid gap-4 md:grid-cols-3">
              {pk.map((p) => (
                <SpotlightCard key={p.name} tilt={false} className={`h-full p-5 ${p.popular ? "border-sky/50" : ""}`}>
                  <p className="flex items-center justify-between text-sm font-semibold text-ink">
                    {p.name}
                    {p.popular && <span className="rounded-full bg-electric px-2 py-0.5 text-[10px] text-white">{l.ui.popular}</span>}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold text-ink">
                    <span className="mr-1 text-sm font-normal text-muted">{l.ui.from}</span>
                    {money(p.price)}
                    <span className="ml-1 text-sm font-normal text-muted">{p.billing === "monthly" ? l.ui.perMonth : l.ui.oneOff}</span>
                  </p>
                  <p className="mt-1 text-xs text-muted">{l.ui.delivery}: {localizeDelivery(p.delivery, l)}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        );
      })}
      <p className="text-xs text-muted">{l.ui.pricesNote}</p>
    </div>
  );
}

function Contact({ l }: { l: LocaleContent }) {
  return (
    <Block title={l.landing.contactTitle} id="kontakt">
      <p className="max-w-2xl text-muted">{l.landing.contactText}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <a href="/book-a-call" className="flex items-center gap-3 rounded-2xl border border-line bg-navy-800/60 p-5 hover:border-sky">
          <CalendarClock className="size-6 text-sky" /><span className="font-semibold text-ink">{l.ui.bookCall}</span>
        </a>
        <a href={waLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl border border-line bg-navy-800/60 p-5 hover:border-sky">
          <MessageCircle className="size-6 text-sky" /><span className="font-semibold text-ink">{l.ui.whatsapp}</span>
        </a>
        <a href={`mailto:${site.contact.email}`} className="flex items-center gap-3 rounded-2xl border border-line bg-navy-800/60 p-5 hover:border-sky">
          <Mail className="size-6 text-sky" /><span className="font-semibold text-ink">{site.contact.email}</span>
        </a>
      </div>
    </Block>
  );
}

function Cta({ l }: { l: LocaleContent }) {
  return (
    <section className="container-x py-12">
      <div className="rounded-[2rem] bg-gradient-to-br from-electric via-[#1d5fd6] to-navy-800 px-6 py-14 text-center md:px-16">
        <h2 className="mx-auto max-w-2xl text-3xl font-bold text-white md:text-4xl">{l.landing.ctaTitle}</h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">{l.landing.ctaText}</p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href="/book-a-call" size="lg" arrow variant="secondary" className="!border-white !bg-white !text-electric hover:!bg-ink">{l.ui.bookCallLong}</ButtonLink>
        </div>
      </div>
    </section>
  );
}

/* ---------- pages ---------- */

export function LocaleLanding({ code }: { code: LocaleCode }) {
  const l = getLocale(code);
  if (!l) notFound();
  const L = l.landing;
  return (
    <div lang={l.code}>
      <LanguageBar l={l} enPath="/" localePath={(c) => `/${c}`} />
      <Hero eyebrow={L.eyebrow} title={L.title} text={L.intro} l={l} />
      <Answer q={L.answer.q} a={L.answer.a} />

      <Block title={L.whyTitle}>
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {L.why.map((w) => (
            <StaggerItem key={w.title}>
              <SpotlightCard className="h-full p-6">
                <h3 className="font-semibold text-ink">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{w.text}</p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </Block>

      <Block title={L.servicesTitle} id="leistungen">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LOCALIZED_SERVICES.map((slug) => {
            const s = l.services[slug];
            const en = getService(slug);
            return (
              <Link key={slug} href={`/${code}/services/${slug}`} className="group block">
                <SpotlightCard className="flex h-full gap-4 p-5">
                  {en && <Icon name={en.icon} className="size-6 shrink-0 text-sky" />}
                  <span>
                    <span className="block font-semibold text-ink group-hover:text-sky">{s.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{s.short}</span>
                    <span className="mt-2 block text-xs font-semibold text-sky">{l.ui.learnMore} →</span>
                  </span>
                </SpotlightCard>
              </Link>
            );
          })}
        </div>
      </Block>

      <Block title={L.processTitle}>
        <ol className="grid gap-4 md:grid-cols-4">
          {L.process.map((p, i) => (
            <li key={p.title} className="rounded-2xl border border-line bg-navy-800/50 p-5">
              <span className="grid size-8 place-items-center rounded-full border border-sky/60 text-xs font-bold text-sky">{i + 1}</span>
              <h3 className="mt-3 font-semibold text-ink">{p.title}</h3>
              <p className="mt-1 text-sm text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </Block>

      <Block title={L.pricingTitle} id="preise">
        <Packages l={l} slugs={["workflow-automation", "ai-chatbot-development", "ai-receptionist"]} />
      </Block>

      <Block title={l.ui.faq}><Accordion items={L.faqs} /></Block>
      <Contact l={l} />
      <Cta l={l} />

      <JsonLd
        data={[
          faqSchema([L.answer, ...L.faqs]),
          { "@context": "https://schema.org", "@type": "WebPage", "@id": absoluteUrl(`/${code}`), url: absoluteUrl(`/${code}`), name: L.seoTitle, inLanguage: l.hrefLang, isPartOf: { "@id": absoluteUrl("/#website") }, about: { "@id": absoluteUrl("/#organization") } },
        ]}
      />
    </div>
  );
}

export function LocaleService({ code, slug }: { code: LocaleCode; slug: string }) {
  const l = getLocale(code);
  if (!l || !isLocalizedService(slug)) notFound();
  const s = l.services[slug];
  const en = getService(slug);
  const path = `/${code}/services/${slug}`;
  return (
    <div lang={l.code}>
      <LanguageBar l={l} enPath={`/services/${slug}`} localePath={(c) => `/${c}/services/${slug}`} />
      <div className="container-x pt-4 text-xs text-muted">
        <Link href={`/${code}`} className="hover:text-sky">{l.ui.home}</Link> <span aria-hidden>›</span> <Link href={`/${code}#leistungen`} className="hover:text-sky">{l.ui.services}</Link> <span aria-hidden>›</span> <span className="text-ink/80">{s.title}</span>
      </div>
      <Hero eyebrow={s.title} title={s.headline} text={s.short} l={l} icon={en?.icon} />

      <section className="container-x py-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <SpotlightCard tilt={false} className="h-full border-danger/20 p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-danger/90">{l.ui.problem}</p>
            <p className="mt-4 leading-relaxed text-muted">{s.problem}</p>
          </SpotlightCard>
          <SpotlightCard tilt={false} className="h-full border-sky/25 p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky">{l.ui.solution}</p>
            <p className="mt-4 leading-relaxed text-muted">{s.explanation}</p>
          </SpotlightCard>
        </div>
      </section>

      <Block title={l.ui.included}>
        <ul className="grid gap-3 md:grid-cols-2">
          {s.features.map((f) => (
            <li key={f} className="flex items-start gap-3 rounded-xl border border-line bg-navy-800/50 p-4 text-sm text-ink/90">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-electric/20 text-sky"><Check className="size-3" strokeWidth={3} /></span>
              {f}
            </li>
          ))}
        </ul>
      </Block>

      <Block title={l.ui.benefits}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.benefits.map((b) => (
            <SpotlightCard key={b.title} className="h-full p-6">
              <h3 className="font-semibold text-ink">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{b.text}</p>
            </SpotlightCard>
          ))}
        </div>
      </Block>

      <Block title={l.ui.packages} id="preise"><Packages l={l} slugs={[slug]} /></Block>
      <Block title={l.ui.faq}><Accordion items={s.faqs} /></Block>
      <Contact l={l} />

      <JsonLd
        data={[
          faqSchema(s.faqs),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.title,
            description: s.metaDescription,
            url: absoluteUrl(path),
            inLanguage: l.hrefLang,
            provider: { "@id": absoluteUrl("/#organization") },
            areaServed: site.markets,
            offers: (servicePricing[slug] ?? []).map((p) => ({ "@type": "Offer", name: p.name, price: p.price, priceCurrency: "USD" })),
          },
        ]}
      />
    </div>
  );
}
