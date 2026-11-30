/**
 * Client-side, session-scoped first-touch attribution. Nothing is sent anywhere until the visitor
 * submits a form; stored in sessionStorage only (cleared when the tab session ends).
 */
const KEY = "shx-first-touch";
export type Attribution = {
  first_landing_page: string;
  referrer?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
};

export function captureFirstTouch() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const u = new URL(window.location.href);
    const q = u.searchParams;
    let referrer: string | undefined;
    try {
      const r = document.referrer ? new URL(document.referrer) : null;
      if (r && r.host !== u.host) referrer = r.host; // host only — no full referring URL (privacy)
    } catch {}
    const keep = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
    const params = new URLSearchParams(keep.filter((k) => q.get(k)).map((k) => [k, q.get(k)!]));
    const a: Attribution = {
      first_landing_page: (u.pathname + (params.toString() ? `?${params}` : "")).slice(0, 500),
      referrer,
      ...Object.fromEntries(keep.filter((k) => q.get(k)).map((k) => [k, q.get(k)!.slice(0, 120)])),
    };
    sessionStorage.setItem(KEY, JSON.stringify(a));
  } catch {}
}

export function getAttribution(): Partial<Attribution> {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
}

type Gtag = (...args: unknown[]) => void;
/** Conversion event → GA4 + Clarity, only if those scripts were loaded (i.e. after analytics consent). */
export function track(event: string, params: Record<string, string | number | undefined> = {}) {
  const w = window as unknown as { gtag?: Gtag; clarity?: Gtag };
  try {
    w.gtag?.("event", event, params);
    w.clarity?.("event", event);
  } catch {}
}
