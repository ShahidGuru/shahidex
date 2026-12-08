import type { Metadata } from "next";
import { site } from "@/config/site";
import type { FAQ } from "@/content/types";

/** Trim to a word boundary for meta descriptions (≤ max chars). */
export const clampText = (t: string, max = 158) => (t.length <= max ? t : t.slice(0, t.lastIndexOf(" ", max - 1)).replace(/[,;:\s]+$/, "") + "…");

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();

/** Build consistent page metadata with canonical + Open Graph + Twitter cards. */
export function pageMetadata({
  title, description, path, noindex = false, type = "website", image, publishedTime, modifiedTime, languages, locale,
}: { title: string; description: string; path: string; noindex?: boolean; type?: "website" | "article"; image?: { url: string; alt: string }; publishedTime?: string; modifiedTime?: string; languages?: Record<string, string>; locale?: string }): Metadata {
  const url = absoluteUrl(path);
  description = clampText(description);
  return {
    title,
    description,
    alternates: { canonical: url, ...(languages ? { languages: Object.fromEntries(Object.entries(languages).map(([k, v]) => [k, absoluteUrl(v)])) } : {}) },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title, description, url, type, siteName: site.name, ...(locale ? { locale } : {}),
      images: [image ? { url: image.url, width: 1200, height: 630, alt: image.alt } : { url: absoluteUrl(site.logo.full), width: 1672, height: 941, alt: site.name }],
      ...(type === "article" && publishedTime ? { publishedTime, modifiedTime: modifiedTime ?? publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [image?.url ?? absoluteUrl(site.logo.full)] },
  };
}

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": absoluteUrl("/#organization"),
  name: site.name,
  url: site.url,
  logo: absoluteUrl(site.logo.mark),
  slogan: site.tagline,
  description: site.description,
  email: site.contact.email,
  telephone: `+${site.contact.whatsapp}`,
  foundingDate: "2026",
  address: { "@type": "PostalAddress", addressLocality: "Bhakkar", addressRegion: "Punjab", postalCode: "30000", addressCountry: "PK" },
  areaServed: site.markets,
  knowsAbout: site.expertise,
  founder: {
    "@type": "Person",
    name: site.founder.name,
    jobTitle: site.founder.role,
    sameAs: site.founder.profiles.map((p) => p.href),
  },
  contactPoint: [
    { "@type": "ContactPoint", contactType: "sales", email: site.contact.email, telephone: `+${site.contact.whatsapp}`, url: absoluteUrl("/contact"), availableLanguage: ["English", "Urdu"] },
  ],
  sameAs: [...site.socials, ...site.listings].filter((s) => s.href).map((s) => s.href),
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  name: site.name,
  url: site.url,
  publisher: { "@id": absoluteUrl("/#organization") },
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
});

export const serviceSchema = (s: { name: string; description: string; path: string; offers?: { name: string; price: number; billing: string }[] }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.name,
  description: s.description,
  url: absoluteUrl(s.path),
  provider: { "@type": "Organization", name: site.name, url: site.url },
  areaServed: site.markets,
  ...(s.offers?.length
    ? {
        offers: s.offers.map((o) => ({
          "@type": "Offer",
          name: o.name,
          price: o.price,
          priceCurrency: "USD",
          ...(o.billing === "monthly" ? { priceSpecification: { "@type": "UnitPriceSpecification", price: o.price, priceCurrency: "USD", unitText: "MONTH" } } : {}),
          url: absoluteUrl(`${s.path}#pricing`),
        })),
      }
    : {}),
});

/** Only use where the FAQs are visibly rendered on the page. */
export const faqSchema = (faqs: FAQ[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const articleSchema = (a: { title: string; description: string; path: string; date: string; updated?: string; author?: { name: string; url?: string; isPerson: boolean; sameAs?: string[] }; keywords?: string[]; image?: string; section?: string }) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: a.title,
  description: a.description,
  datePublished: a.date,
  dateModified: a.updated ?? a.date,
  mainEntityOfPage: absoluteUrl(a.path),
  url: absoluteUrl(a.path),
  inLanguage: "en",
  isPartOf: { "@type": "Blog", "@id": absoluteUrl("/blog#blog"), name: `${site.name} Blog`, url: absoluteUrl("/blog") },
  ...(a.image ? { image: [a.image] } : {}),
  ...(a.section ? { articleSection: a.section } : {}),
  ...(a.keywords?.length ? { keywords: a.keywords.join(", ") } : {}),
  author: a.author?.isPerson
    ? { "@type": "Person", name: a.author.name, ...(a.author.url ? { url: a.author.url } : {}), ...(a.author.sameAs?.length ? { sameAs: a.author.sameAs } : {}) }
    : { "@type": "Organization", "@id": absoluteUrl("/#organization"), name: site.name, url: site.url },
  publisher: { "@type": "Organization", "@id": absoluteUrl("/#organization"), name: site.name, logo: { "@type": "ImageObject", url: absoluteUrl(site.logo.mark) } },
});
