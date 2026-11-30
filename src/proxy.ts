import { NextResponse, type NextRequest } from "next/server";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { solutions } from "@/content/solutions";
import { blogPosts } from "@/content/site-content";

/**
 * Return a real HTTP 404 for unknown slugs. With Cache Components, pages
 * render on request for unlisted params and stream with status 200 + noindex;
 * catching them here gives crawlers a proper 404 instead.
 */
const known: Record<string, Set<string>> = {
  services: new Set(services.map((s) => s.slug)),
  industries: new Set(industries.map((s) => s.slug)),
  solutions: new Set(solutions.map((s) => s.slug)),
  blog: new Set(blogPosts.map((s) => s.slug)),
};

export function proxy(req: NextRequest) {
  const [, section, slug, extra] = req.nextUrl.pathname.split("/");
  if (section && slug && known[section] && (extra !== undefined || !known[section].has(slug))) {
    return NextResponse.rewrite(new URL("/_not-found", req.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = { matcher: ["/services/:path+", "/industries/:path+", "/solutions/:path+", "/blog/:path+"] };
