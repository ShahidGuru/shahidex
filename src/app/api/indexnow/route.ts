import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import sitemap from "@/app/sitemap";
import { site } from "@/config/site";
import { allArticles, isPublic } from "@/content/articles";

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

function cronAuthorised(req: Request) {
  const secret = process.env.CRON_SECRET;
  const given = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!secret || !given) return false;
  const a = Buffer.from(secret), b = Buffer.from(given);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function submit(urls: string[]) {
  const host = new URL(site.url).host;
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: KEY, keyLocation: `${site.url}/${KEY}.txt`, urlList: urls }),
    signal: AbortSignal.timeout(10_000),
  });
  return res;
}

/**
 * Daily Vercel Cron (see vercel.json): submits live articles published or updated in the last 2 days (UTC),
 * plus the blog index. Runs after the daily production redeploy. Auth: Bearer <CRON_SECRET> (sent by Vercel Cron).
 */
export async function GET(req: Request) {
  if (!cronAuthorised(req)) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  // Articles published or updated in the last 2 days (UTC) — covers the daily drip and bulk publishes.
  const since = new Date(Date.now() - 2 * 86_400_000).toISOString().slice(0, 10);
  const fresh = allArticles.filter((a) => isPublic(a) && (a.date >= since || (a.updated ?? "") >= since));
  if (!fresh.length) return NextResponse.json({ submitted: 0, note: `No articles published or updated since ${since}` });
  const urls = [...fresh.map((a) => `${site.url}/blog/${a.slug}`), `${site.url}/blog`, `${site.url}/resources`];
  const res = await submit(urls);
  return NextResponse.json({ submitted: urls.length, urls, status: res.status }, { status: res.ok ? 200 : 502 });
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

  const res = await submit(urls);
  return NextResponse.json({ submitted: urls.length, status: res.status }, { status: res.ok ? 200 : 502 });
}
