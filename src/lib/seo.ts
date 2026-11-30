import type { Metadata } from "next";
import { site } from "@/config/site";
import type { FAQ } from "@/content/types";

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();

/** Build consistent page metadata with canonical + Open Graph + Twitter cards. */
export function pageMetadata({
  title, description, path, noindex = false, type = "website",
}: { title: string; description: string; path: string; noindex?: boolean; type?: "website" | "article" }): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: { title, description, url, type, siteName: site.name, images: [{ url: absoluteUrl(site.logo.full), width: 1672, height: 941, alt: site.name }] },
    twitter: { card: "summary_large_image", title, description, images: [absoluteUrl(site.logo.full)] },
  };
}

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: absoluteUrl(site.logo.mark),
  slogan: site.tagline,
  email: site.contact.email,
  areaServed: site.markets,
  sameAs: site.socials.filter((s) => s.href).map((s) => s.href),
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
});

export const serviceSchema = (s: { name: string; description: string; path: string }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.name,
  description: s.description,
  url: absoluteUrl(s.path),
  provider: { "@type": "Organization", name: site.name, url: site.url },
  areaServed: site.markets,
});

/** Only use where the FAQs are visibly rendered on the page. */
export const faqSchema = (faqs: FAQ[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const articleSchema = (a: { title: string; description: string; path: string; date: string }) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: a.title,
  description: a.description,
  datePublished: a.date,
  dateModified: a.date,
  mainEntityOfPage: absoluteUrl(a.path),
  publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: absoluteUrl(site.logo.mark) } },
});
