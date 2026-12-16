import { NextResponse, type NextRequest } from "next/server";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { solutions } from "@/content/solutions";
import { integrations } from "@/content/integrations";
import { publishedArticles } from "@/content/articles";
import { LOCALIZED_SERVICES } from "@/content/i18n/types";

/**
 * 1. Return a real HTTP 404 for unknown slugs. With Cache Components, pages
 *    render on request for unlisted params and stream with status 200 + noindex;
 *    catching them here gives crawlers a proper 404 instead.
 * 2. Protect /admin/* with HTTP Basic auth (ADMIN_USER / ADMIN_PASSWORD).
 *    If those env vars are not set, /admin returns 404.
 */
const known: Record<string, Set<string>> = {
  services: new Set(services.map((s) => s.slug)),
  industries: new Set([...industries.map((s) => s.slug), "education"]),
  solutions: new Set(solutions.map((s) => s.slug)),
  integrations: new Set(integrations.map((s) => s.slug)),
  blog: new Set(publishedArticles().map((s) => s.slug)),
};

/** Paginated blog index: /blog/page/2 … /blog/page/<last> (24 per page, see components/blog/blog-list.tsx). */
const blogPages = Math.max(1, Math.ceil(publishedArticles().length / 24));
const isBlogPage = (slug: string, extra: string | undefined, rest: string[]) =>
  slug === "page" && extra !== undefined && rest.length === 0 && /^[0-9]+$/.test(extra) && Number(extra) >= 2 && Number(extra) <= blogPages;

const notFound = (req: NextRequest) => NextResponse.rewrite(new URL("/_not-found", req.url), { status: 404 });

function adminGate(req: NextRequest) {
  const user = process.env.ADMIN_USER, pass = process.env.ADMIN_PASSWORD;
  if (!user || !pass) return notFound(req);
  const header = req.headers.get("authorization") ?? "";
  const [scheme, encoded] = header.split(" ");
  if (scheme === "Basic" && encoded) {
    const [u, ...rest] = atob(encoded).split(":");
    if (u === user && rest.join(":") === pass) {
      const res = NextResponse.next();
      res.headers.set("X-Robots-Tag", "noindex, nofollow");
      return res;
    }
  }
  return new NextResponse("Authentication required", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="Shahidex admin"', "X-Robots-Tag": "noindex" } });
}

export function proxy(req: NextRequest) {
  const [, section, slug, extra, ...rest] = req.nextUrl.pathname.split("/");
  if (section === "admin") return adminGate(req);
  // Translated pages: /de, /de/services/<localized slug> (same for fr, it); anything else is a 404.
  if (section === "de" || section === "fr" || section === "it") {
    if (!slug) return NextResponse.next();
    if (slug === "services" && extra && rest.length === 0 && (LOCALIZED_SERVICES as readonly string[]).includes(extra)) return NextResponse.next();
    return notFound(req);
  }
  if (section === "blog" && isBlogPage(slug, extra, rest)) return NextResponse.next();
  if (section && slug && known[section] && (extra !== undefined || !known[section].has(slug))) return notFound(req);
  return NextResponse.next();
}

export const config = {
  matcher: ["/services/:path+", "/industries/:path+", "/solutions/:path+", "/integrations/:path+", "/blog/:path+", "/admin", "/admin/:path*", "/de/:path+", "/fr/:path+", "/it/:path+"],
};
