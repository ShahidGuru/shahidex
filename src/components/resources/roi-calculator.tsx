"use client";

import { useMemo, useState } from "react";

type Field = { key: keyof Inputs; label: string; help: string; min: number; max: number; step: number; prefix?: string; suffix?: string };
type Inputs = { tasksPerWeek: number; minutesPerTask: number; automatedShare: number; hourlyCost: number; setupCost: number; monthlyCost: number };

const FIELDS: Field[] = [
  { key: "tasksPerWeek", label: "How many times a week does the task happen?", help: "e.g. enquiries handled, invoices entered, bookings made", min: 1, max: 2000, step: 1 },
  { key: "minutesPerTask", label: "Minutes of staff time each time", help: "Include copying data, chasing and checking", min: 1, max: 240, step: 1, suffix: "min" },
  { key: "automatedShare", label: "Share of that time automation would remove", help: "Be conservative — 50–80% is typical when a person still reviews", min: 0, max: 100, step: 5, suffix: "%" },
  { key: "hourlyCost", label: "Hourly cost of the person doing it", help: "Wage plus overheads, in your currency", min: 1, max: 500, step: 1, prefix: "$" },
  { key: "setupCost", label: "One-off setup cost", help: "From a quote or package price", min: 0, max: 50000, step: 50, prefix: "$" },
  { key: "monthlyCost", label: "Monthly running cost", help: "Software plans, AI usage, messaging fees", min: 0, max: 5000, step: 5, prefix: "$" },
];

const WEEKS_PER_MONTH = 52 / 12;
const fmt = (n: number, d = 0) => n.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });

export function RoiCalculator() {
  const [v, setV] = useState<Inputs>({ tasksPerWeek: 40, minutesPerTask: 10, automatedShare: 70, hourlyCost: 25, setupCost: 599, monthlyCost: 30 });

  const r = useMemo(() => {
    const hoursSavedMonth = (v.tasksPerWeek * v.minutesPerTask * (v.automatedShare / 100) * WEEKS_PER_MONTH) / 60;
    const grossMonth = hoursSavedMonth * v.hourlyCost;
    const netMonth = grossMonth - v.monthlyCost;
    const paybackMonths = netMonth > 0 ? v.setupCost / netMonth : Infinity;
    const firstYear = netMonth * 12 - v.setupCost;
    return { hoursSavedMonth, grossMonth, netMonth, paybackMonths, firstYear };
  }, [v]);

  return (
    <div className="grid gap-8 lg:grid-cols-[3fr_2fr]">
      <form className="grid gap-5" onSubmit={(e) => e.preventDefault()} aria-label="Automation ROI inputs">
        {FIELDS.map((f) => (
          <label key={f.key} className="block">
            <span className="text-sm font-semibold text-ink">{f.label}</span>
            <span className="mt-0.5 block text-xs text-muted">{f.help}</span>
            <span className="mt-2 flex items-center gap-2 rounded-xl border border-line bg-navy-900/70 px-3 focus-within:border-sky">
              {f.prefix && <span className="text-muted">{f.prefix}</span>}
              <input
                type="number" inputMode="decimal" min={f.min} max={f.max} step={f.step} value={v[f.key]}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  setV((p) => ({ ...p, [f.key]: Number.isFinite(n) ? Math.min(Math.max(n, f.min), f.max) : p[f.key] }));
                }}
                className="w-full bg-transparent py-2.5 text-ink outline-none"
              />
              {f.suffix && <span className="text-muted">{f.suffix}</span>}
            </span>
          </label>
        ))}
      </form>

      <div className="h-fit rounded-3xl border border-sky/40 bg-gradient-to-b from-electric/15 to-navy-900 p-6 lg:sticky lg:top-28" aria-live="polite">
        <h2 className="text-lg font-semibold">Your estimate</h2>
        <dl className="mt-4 grid gap-4">
          <div><dt className="text-xs uppercase tracking-wider text-muted">Hours saved per month</dt><dd className="text-3xl font-bold text-ink">{fmt(r.hoursSavedMonth, 1)}</dd></div>
          <div><dt className="text-xs uppercase tracking-wider text-muted">Value of time saved per month</dt><dd className="text-2xl font-bold text-ink">${fmt(r.grossMonth)}</dd></div>
          <div><dt className="text-xs uppercase tracking-wider text-muted">Net monthly benefit (after running costs)</dt><dd className={`text-2xl font-bold ${r.netMonth >= 0 ? "text-emerald-300" : "text-rose-300"}`}>${fmt(r.netMonth)}</dd></div>
          <div><dt className="text-xs uppercase tracking-wider text-muted">Payback period</dt><dd className="text-2xl font-bold text-ink">{Number.isFinite(r.paybackMonths) ? `${fmt(r.paybackMonths, 1)} months` : "Doesn't pay back on time savings alone"}</dd></div>
          <div><dt className="text-xs uppercase tracking-wider text-muted">First-year net result</dt><dd className={`text-2xl font-bold ${r.firstYear >= 0 ? "text-emerald-300" : "text-rose-300"}`}>${fmt(r.firstYear)}</dd></div>
        </dl>
        <p className="mt-5 text-xs leading-relaxed text-muted">An estimate from your inputs only — not a guarantee. It counts staff time saved and ignores extra revenue from faster responses, which can be larger but is harder to predict.</p>
      </div>
    </div>
  );
}
