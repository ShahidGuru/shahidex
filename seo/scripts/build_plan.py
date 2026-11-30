"""Generate SEO CSVs + the admin content-calendar JSON from plan_data.py and briefs_data.py."""
import csv, json, os, sys, datetime as dt
sys.path.insert(0, os.path.dirname(__file__))
from plan_data import *  # noqa
from briefs_data import CLUSTERS, B, PRIORITY_HIGH

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
P = lambda *a: os.path.join(ROOT, "seo", *a)

def score(intent, url, demand):
    commercial = {"Transactional": 5, "Commercial": 4, "Informational": 2, "Navigational": 1}[intent]
    relevance = 5 if url.startswith(("/services", "/solutions", "/integrations")) else 4
    intent_rel = 5 if intent in ("Transactional", "Commercial") else 3
    better = 4  # SERPs observed are dominated by vendor-biased lists, marketplace gigs and thin duplicates
    s = dict(intent=intent_rel, commercial=commercial, service=relevance, better=better, demand=demand)
    s["overall"] = round((s["intent"] * 1.0 + s["commercial"] * 1.5 + s["service"] * 1.5 + s["better"] * 1.0 + s["demand"] * 1.0) / 6.0, 2)
    return s

def funnel(intent):
    return {"Informational": "Awareness", "Commercial": "Consideration", "Transactional": "Decision", "Navigational": "Decision"}[intent]

def prio(o):
    return "High" if o >= 4.0 else "Medium" if o >= 3.3 else "Low"

cols = ["Keyword", "Keyword type", "Primary topic", "Search intent", "Country", "Language", "Monthly volume", "Keyword difficulty",
        "Trends direction", "CPC", "Funnel stage", "Score: intent relevance", "Score: commercial value", "Score: service relevance",
        "Score: ability to create better content", "Score: evidence of demand", "Overall score", "Priority", "Target URL",
        "Content type", "Source", "Research date"]
rows = []
def add(kw, ktype, topic, intent, url, ctype, trend, demand, source):
    s = score(intent, url, demand)
    rows.append([kw, ktype, topic, intent, "Global English (US/UK/CA/AU primary)", "en", "N/A", "N/A", trend, "N/A", funnel(intent),
                 s["intent"], s["commercial"], s["service"], s["better"], s["demand"], s["overall"], prio(s["overall"]), url, ctype, source, RESEARCH_DATE])

for kw, intent, url, ctype, trend, demand, related in KEYWORDS:
    src = "Google Trends (browser)" if trend not in ("Not measured",) else "SERP review + master prompt seed"
    add(kw, "Primary", kw, intent, url, ctype, trend, demand, src)
    for r in related:
        ri = "Commercial" if any(m in r for m in ("services", "company", "agency", "consultant", "expert", "developer", "pricing", "cost", "hire", "near me")) else intent
        add(r, "Related/long-tail", kw, ri, url, ctype, "Not measured", max(1, demand - 1), "Derived variant (SERP/competitor phrasing) — verify in keyword tool")
for c in COMPARISONS:
    add(c, "Comparison", "comparison", "Commercial", "/blog/" + c.replace(" ", "-").replace(".", ""), "Comparison", "Not measured", 3, "SERP review")
for ind, kw, rel in INDUSTRY_GROUPS:
    add(kw, "Industry", INDUSTRIES[ind], "Commercial", f"/industries/{ind}", "Industry page", "Not measured", 2, "Industry research (docs/industry-research.md)")
    for r in rel:
        add(r, "Industry long-tail", INDUSTRIES[ind], "Commercial", f"/industries/{ind}", "Industry page", "Not measured", 2, "Derived variant — verify")
# Article primaries also count as primary keywords (each owns one URL)
for b in B:
    add(b[3], "Primary", b[3], b[5], f"/blog/{b[2]}", "Blog article", "Not measured", 2, "Brief primary (SERP phrasing review)")
# Question keywords: the FAQ questions from briefs (genuine PAA-style questions observed across SERP pages)
qs = []
for b in B:
    for q in b[9].split(";"):
        qs.append((q.strip().rstrip("?").lower() + "?", b))
seen = set()
for q, b in qs:
    if q in seen: continue
    seen.add(q)
    add(q, "Question", b[3], "Informational", f"/blog/{b[2]}", "FAQ section", "Not measured", 2, "Brief FAQ (SERP/PAA-style phrasing) — verify")

# de-duplicate by keyword (first wins)
uniq, out = set(), []
for r in rows:
    if r[0] in uniq: continue
    uniq.add(r[0]); out.append(r)
os.makedirs(P("research"), exist_ok=True)
with open(P("research", "keyword-master.csv"), "w", newline="") as f:
    w = csv.writer(f); w.writerow(cols); w.writerows(out)

# clusters
with open(P("research", "keyword-clusters.csv"), "w", newline="") as f:
    w = csv.writer(f); w.writerow(["Cluster primary keyword", "Search intent", "Target URL", "Grouped keywords (one page targets all)", "Cannibalisation guard"])
    for kw, intent, url, ctype, trend, demand, related in KEYWORDS:
        w.writerow([kw, intent, url, "; ".join(related), "Only this URL may target this group"])
    for ind in INDUSTRIES:
        g = [x for x in INDUSTRY_GROUPS if x[0] == ind]
        w.writerow([g[0][1] if g else INDUSTRIES[ind], "Commercial", f"/industries/{ind}", "; ".join(k for _, k, r in g for k in [k] + r), "Industry blog posts must link here, not compete"])

# country
with open(P("research", "country-keywords.csv"), "w", newline="") as f:
    w = csv.writer(f); w.writerow(["Country", "Locale", "Terminology & spelling notes", "Priority keyword", "Evidence", "Action", "Research date"])
    measured = {"US", "UK", "CA", "AU", "DE", "FR"}
    for c, (loc, notes, kws) in COUNTRY_RULES.items():
        for k in kws:
            w.writerow([c, loc, notes, k, "Google Trends 12m (see google-trends-research.md)" if c in measured else "Not measured — verify", "Serve with English pages" if not loc.startswith(("de", "fr")) else "English now; localise only after local keyword research", RESEARCH_DATE])

# briefs + calendar
start = dt.date(2026, 12, 8)
high = [b for b in B if b[0] in PRIORITY_HIGH]
rest = [b for b in B if b[0] not in PRIORITY_HIGH]
order = high + rest
dates = {}
d = start
for i, b in enumerate(order):
    per_week = 6 if i < 20 else 5  # weeks 2-4 ≈ 20, months 2-3 ≈ 20-25 each, rest after
    dates[b[0]] = d
    if (i + 1) % per_week == 0: d += dt.timedelta(days=7)

bcols = ["No", "Cluster", "Title", "Suggested URL", "Primary keyword", "Secondary keywords", "Long-tail keywords", "Search intent", "Target country",
         "Funnel stage", "Priority", "Related service page", "Internal links", "FAQs", "Conversion CTA", "Research sources", "Content differentiation",
         "Cannibalisation note", "Recommended length", "Status", "Planned publish date"]
kw_lookup = {k[0]: k for k in KEYWORDS}
plan_json = []
with open(P("content", "article-briefs.csv"), "w", newline="") as f:
    w = csv.writer(f); w.writerow(bcols)
    for b in B:
        no, title, slug, primary, sec, intent, fun, svc, links, faqs, angle, note = b
        cl = next(c for c, rng in [(c, range((c - 1) * 10 + 1, c * 10 + 1)) for c in CLUSTERS] if no in rng)
        cname, csvc, cta, sources = CLUSTERS[cl]
        longtail = "; ".join(kw_lookup.get(primary, (None,) * 7)[6] or []) or "Verify via autocomplete/PAA before drafting"
        length = "1,800–2,500" if ("Complete" in title or "Guide" in title) else "1,200–1,800" if intent != "Informational" or "How to" in title else "800–1,200"
        il = f"/services/{svc}; " + links.replace(";", "; ")
        prio_ = "High" if no in PRIORITY_HIGH else ("Medium" if intent in ("Commercial", "Transactional") else "Low")
        status = "Brief Approved" if no in PRIORITY_HIGH else "Idea"
        row = [no, f"{cl}. {cname}", title, f"/blog/{slug}", primary, sec.replace(";", "; "), longtail, intent, "Global English (US/UK/CA/AU)", fun, prio_,
               f"/services/{svc}", il, faqs.replace(";", " | "), cta, sources, angle, note, length, status, dates[no].isoformat()]
        w.writerow(row)
        plan_json.append(dict(no=no, cluster=cname, title=title, slug=slug, primary=primary, intent=intent, funnel=fun, priority=prio_,
                              service=svc, status=status, date=dates[no].isoformat(), country="Global EN"))
with open(P("strategy", "content-calendar.csv"), "w", newline="") as f:
    w = csv.writer(f); w.writerow(["Planned publish date", "No", "Title", "Cluster", "Priority", "Status", "Owner", "Reviewer"])
    for b in sorted(plan_json, key=lambda x: x["date"]):
        w.writerow([b["date"], b["no"], b["title"], b["cluster"], b["priority"], b["status"], "Shahidex editor", "Subject-matter reviewer (required)"])
with open(os.path.join(ROOT, "src", "content", "seo-plan.json"), "w") as f:
    json.dump(plan_json, f, indent=0)

# sanity checks
slugs = [b[2] for b in B]; prim = [b[3] for b in B]
assert len(B) == 120 and len(set(slugs)) == 120, "duplicate slugs"
dupes = {p for p in prim if prim.count(p) > 1}
counts = {}
for r in out: counts[r[1]] = counts.get(r[1], 0) + 1
print("keywords:", len(out), counts, "| briefs:", len(B), "| duplicate primaries:", dupes or "none")
