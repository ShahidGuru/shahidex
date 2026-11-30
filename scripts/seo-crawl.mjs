// SEO crawler: node scripts/seo-crawl.mjs http://localhost:3100
// Crawls sitemap URLs + discovered internal links; checks status, title, description, canonical, robots, h1, JSON-LD validity,
// duplicate titles/descriptions, broken internal links and orphan pages. Writes seo/reports/crawl-report.json.
import fs from "node:fs";
const base = process.argv[2] || "http://localhost:3100";
const SITE = process.env.SITE_ORIGIN || "https://shahidex.com";
const get = async (u) => { const r = await fetch(u, { redirect: "manual" }); return { status: r.status, text: r.status < 300 ? await r.text() : "", loc: r.headers.get("location") }; };
const sm = await (await fetch(base + "/sitemap.xml")).text();
const sitemap = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const pick = (h, re) => (h.match(re) || [])[1];
const pages = {}, inbound = {}, broken = [], queue = [...sitemap], seen = new Set();
while (queue.length) {
  const p = queue.shift(); if (seen.has(p)) continue; seen.add(p);
  const r = await get(base + p);
  const h = r.text;
  const ld = [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => { try { const j = JSON.parse(m[1]); return [].concat(j).map((x) => x["@type"]).join(","); } catch { return "INVALID"; } });
  pages[p] = {
    status: r.status, loc: r.loc,
    title: pick(h, /<title>(.*?)<\/title>/), desc: pick(h, /<meta name="description" content="(.*?)"/),
    canonical: pick(h, /<link rel="canonical" href="(.*?)"/), robots: pick(h, /<meta name="robots" content="(.*?)"/),
    h1: (h.match(/<h1[\s>]/g) || []).length, ld, inSitemap: sitemap.includes(p),
    words: h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length,
  };
  for (const m of h.matchAll(/href="(\/[^"#?]*)/g)) {
    const t = m[1].replace(/\/$/, "") || "/";
    if (/^\/(_next|api|images|fonts|icon|apple-icon|favicon|brand|.*\.(png|jpg|svg|ico|xml|txt|webp|woff2))/.test(t)) continue;
    (inbound[t] ||= new Set()).add(p);
    if (!seen.has(t)) queue.push(t);
  }
}
for (const [p, v] of Object.entries(pages)) if (v.status >= 400) broken.push({ page: p, status: v.status, linkedFrom: [...(inbound[p] || [])].slice(0, 5) });
const ok = Object.entries(pages).filter(([, v]) => v.status === 200);
const dup = (k) => { const m = {}; for (const [p, v] of ok) if (v[k]) (m[v[k]] ||= []).push(p); return Object.fromEntries(Object.entries(m).filter(([, a]) => a.length > 1)); };
const issues = [];
for (const [p, v] of ok) {
  if (!v.title) issues.push([p, "missing title"]);
  if (!v.desc) issues.push([p, "missing meta description"]);
  else if (v.desc.length > 165) issues.push([p, `description ${v.desc.length} chars`]);
  if (v.title && v.title.length > 65) issues.push([p, `title ${v.title.length} chars`]);
  if (!v.canonical) issues.push([p, "missing canonical"]);
  else if (new URL(v.canonical).pathname.replace(/\/$/, "") !== (p === "/" ? "" : p)) issues.push([p, `canonical mismatch ${v.canonical}`]);
  if (v.h1 !== 1) issues.push([p, `h1 count ${v.h1}`]);
  if (v.ld.includes("INVALID")) issues.push([p, "invalid JSON-LD"]);
  if (v.robots?.includes("noindex") && v.inSitemap) issues.push([p, "noindex page in sitemap"]);
  if (!v.inSitemap && !v.robots?.includes("noindex")) issues.push([p, "indexable but not in sitemap"]);
}
const orphans = sitemap.filter((p) => p !== "/" && !(inbound[p] && [...inbound[p]].some((x) => x !== p)));
const report = { base, crawled: Object.keys(pages).length, sitemapUrls: sitemap.length, ok: ok.length, broken, orphans, duplicateTitles: dup("title"), duplicateDescriptions: dup("desc"), issues, pages };
fs.mkdirSync("seo/reports", { recursive: true });
fs.writeFileSync("seo/reports/crawl-report.json", JSON.stringify(report, null, 1));
console.log(JSON.stringify({ crawled: report.crawled, sitemapUrls: report.sitemapUrls, ok: report.ok, broken: broken.length, orphans, dupTitles: Object.keys(report.duplicateTitles).length, dupDescs: Object.keys(report.duplicateDescriptions).length, issues: issues.length, sampleIssues: issues.slice(0, 25) }, null, 1));
