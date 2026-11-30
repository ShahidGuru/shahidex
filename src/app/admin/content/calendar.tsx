"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

export type Row = { no: number; cluster: string; title: string; slug: string; primary: string; intent: string; priority: string; service: string; status: string; date: string; country: string; drafted: boolean; live: boolean; approved: boolean; inbound: number; links: number };

const uniq = (xs: string[]) => ["All", ...Array.from(new Set(xs)).sort()];

export function ContentCalendar({ rows }: { rows: Row[] }) {
  const [f, setF] = useState({ cluster: "All", status: "All", priority: "All", country: "All", q: "" });
  const filtered = useMemo(
    () => rows
      .filter((r) => (f.cluster === "All" || r.cluster === f.cluster) && (f.status === "All" || r.status === f.status) && (f.priority === "All" || r.priority === f.priority) && (f.country === "All" || r.country === f.country) && (!f.q || (r.title + r.primary).toLowerCase().includes(f.q.toLowerCase())))
      .sort((a, b) => a.date.localeCompare(b.date)),
    [rows, f],
  );
  const counts = rows.reduce<Record<string, number>>((m, r) => ((m[r.status] = (m[r.status] ?? 0) + 1), m), {});
  const sel = (key: keyof typeof f, opts: string[]) => (
    <label className="text-xs text-muted">
      {key}
      <select value={f[key]} onChange={(e) => setF({ ...f, [key]: e.target.value })} className="mt-1 block rounded-lg border border-line bg-navy-800 px-2 py-1.5 text-sm text-ink">
        {opts.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-2 text-xs">{Object.entries(counts).map(([k, v]) => <span key={k} className="rounded-full border border-line px-3 py-1 text-muted">{k}: <b className="text-ink">{v}</b></span>)}</div>
      <div className="mt-5 flex flex-wrap items-end gap-3">
        {sel("cluster", uniq(rows.map((r) => r.cluster)))}
        {sel("status", uniq(rows.map((r) => r.status)))}
        {sel("priority", uniq(rows.map((r) => r.priority)))}
        {sel("country", uniq(rows.map((r) => r.country)))}
        <label className="text-xs text-muted">search<input value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} className="mt-1 block rounded-lg border border-line bg-navy-800 px-2 py-1.5 text-sm text-ink" /></label>
        <span className="text-sm text-muted">{filtered.length} rows</span>
      </div>
      <div className="mt-5 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[1100px] text-left text-sm">
          <thead className="bg-white/5 text-xs uppercase tracking-wider text-muted">
            <tr>{["Date", "#", "Title / primary keyword", "Cluster", "Priority", "Status", "Service", "Links out", "Inbound", "Preview"].map((h) => <th key={h} className="px-3 py-2.5">{h}</th>)}</tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.slug} className="border-t border-line align-top">
                <td className="whitespace-nowrap px-3 py-2.5 text-muted">{r.date}</td>
                <td className="px-3 py-2.5 text-muted">{r.no || "—"}</td>
                <td className="px-3 py-2.5"><span className="text-ink">{r.title}</span><br /><span className="text-xs text-muted">{r.primary} · {r.intent}</span></td>
                <td className="px-3 py-2.5 text-xs text-muted">{r.cluster}</td>
                <td className="px-3 py-2.5">{r.priority}</td>
                <td className="px-3 py-2.5"><span className={`rounded-full px-2 py-0.5 text-xs ${r.live ? "bg-emerald-500/15 text-emerald-300" : r.drafted ? "bg-amber-400/15 text-amber-200" : "bg-white/5 text-muted"}`}>{r.status}</span>{r.drafted && !r.approved && <span className="ml-1 text-[10px] text-amber-300">needs human review</span>}</td>
                <td className="px-3 py-2.5 text-xs text-muted">{r.service}</td>
                <td className="px-3 py-2.5 text-center">{r.drafted ? r.links : "—"}</td>
                <td className={`px-3 py-2.5 text-center ${r.live && r.inbound === 0 ? "text-amber-300" : ""}`}>{r.drafted ? r.inbound : "—"}</td>
                <td className="px-3 py-2.5">{r.drafted ? <Link href={`/admin/preview/${r.slug}`} className="text-sky hover:underline">Open</Link> : <span className="text-muted">brief</span>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted">Amber inbound = live article with no inbound links from other articles (orphan risk).</p>
    </div>
  );
}
