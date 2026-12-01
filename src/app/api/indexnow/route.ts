import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import sitemap from "@/app/sitemap";
import { site } from "@/config/site";

/**
 * IndexNow: tell participating search engines (Bing and partners) which URLs were added or updated.
 * POST /api/indexnow  with  Authorization: Bearer <INDEXNOW_SECRET>
 * Body (optional): { "urls": ["https://shahidex.com/blog/..."] } — defaults to every sitemap URL.
 * The public key file lives at /<INDEXNOW_KEY>.txt (see /public).
 */
const KEY = "63e5e4b1b10bedba24aae7b5289c33a2";

function authorised(req: Request) {
  const secret = process.env.INDEXNOW_SECRET;
  const given = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!secret || !given) return false;
  const a = Buffer.from(secret), b = Buffer.from(given);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  if (!authorised(req)) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const host = new URL(site.url).host;
  let urls: string[] = [];
  try {
    const body = (await req.json().catch(() => ({}))) as { urls?: unknown };
    if (Array.isArray(body.urls)) urls = body.urls.filter((u): u is string => typeof u === "string");
  } catch {}
  if (!urls.length) urls = sitemap().map((e) => e.url);
  urls = [...new Set(urls)].filter((u) => {
    try { return new URL(u).host === host; } catch { return false; }
  }).slice(0, 10000);
  if (!urls.length) return NextResponse.json({ error: "No valid URLs for this host" }, { status: 422 });

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: KEY, keyLocation: `${site.url}/${KEY}.txt`, urlList: urls }),
    signal: AbortSignal.timeout(10_000),
  });
  return NextResponse.json({ submitted: urls.length, status: res.status }, { status: res.ok ? 200 : 502 });
}
