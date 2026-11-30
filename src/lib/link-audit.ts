import { allArticles, isPublic, type Article } from "@/content/articles";
import { services } from "@/content/services";

const linksIn = (a: Article) => {
  const text = JSON.stringify(a.body);
  return [...text.matchAll(/\]\((\/[^)\s]+)\)/g)].map((m) => m[1]);
};

/** Internal-link audit for the content-to-service linking system (master prompt §14). */
export function linkAudit() {
  const pub = allArticles.filter(isPublic);
  const inbound: Record<string, number> = {};
  for (const a of pub) {
    for (const href of [...linksIn(a), ...(a.related ?? []).map((s) => `/blog/${s}`)]) inbound[href] = (inbound[href] ?? 0) + 1;
  }
  return allArticles.map((a) => {
    const links = linksIn(a);
    const svc = a.service ? `/services/${a.service}` : undefined;
    return {
      slug: a.slug,
      service: a.service ?? "",
      bodyServiceLink: !!svc && links.includes(svc),
      internalLinks: links.length,
      inboundFromArticles: inbound[`/blog/${a.slug}`] ?? 0,
      orphan: isPublic(a) && (inbound[`/blog/${a.slug}`] ?? 0) === 0,
      validService: !a.service || services.some((s) => s.slug === a.service),
    };
  });
}
