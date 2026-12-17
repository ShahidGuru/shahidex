"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureFirstTouch, track } from "@/lib/attribution";

/**
 * Site-wide behaviour tracking (sent only after analytics consent, see lib/attribution `track`).
 * - Conversion intents: book_call_click, calendly_click, email_click, phone_click, consultation_booked
 * - cta_click for buttons and button-style links, nav_click for header/footer menus, link_click for in-content links
 * - proof_click (review platforms), template_download, outbound_click
 * - form_start (first interaction with each form), scroll_depth (25/50/75/90%)
 * No personal data: only labels, locations and URLs of the site's own elements.
 */

const PROOF_HOSTS: Record<string, string> = { "peopleperhour.com": "peopleperhour", "upwork.com": "upwork", "guru.com": "guru", "linkedin.com": "linkedin", "contra.com": "contra" };

function labelOf(el: HTMLElement): string {
  const t = el.getAttribute("aria-label") || el.getAttribute("title") || el.textContent || "";
  return t.replace(/\s+/g, " ").trim().slice(0, 80) || "(no label)";
}

/** Where on the page the element sits: header, footer, a dialog, or the nearest section's heading. */
function locationOf(el: HTMLElement): string {
  const explicit = el.closest<HTMLElement>("[data-track-location]")?.dataset.trackLocation;
  if (explicit) return explicit;
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  if (el.closest('[role="dialog"]')) return el.closest<HTMLElement>('[role="dialog"]')?.getAttribute("aria-label") || "dialog";
  const section = el.closest("section");
  const h = section?.querySelector("h1, h2");
  if (h?.textContent) return h.textContent.replace(/\s+/g, " ").trim().slice(0, 60);
  return section?.id || "page";
}

function formName(f: HTMLFormElement): string {
  return f.dataset.form || f.getAttribute("aria-label") || f.getAttribute("name") || f.id || "form";
}

export function AttributionCapture() {
  const pathname = usePathname();

  // Clicks, form starts, Calendly bookings
  useEffect(() => {
    captureFirstTouch();
    const started = new WeakSet<HTMLFormElement>();

    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement)?.closest?.<HTMLElement>("a, button");
      if (!el) return;
      const page = location.pathname;
      const label = labelOf(el);
      const where = locationOf(el);

      if (el.tagName === "A") {
        const href = el.getAttribute("href") ?? "";
        if (href.startsWith("/book-a-call")) return track("book_call_click", { cta_text: label, cta_location: where });
        if (href.includes("calendly.com") || href.includes("calendar.app.google") || href.includes("appointments/schedules")) return track("calendly_click", { cta_location: where });
        if (href.startsWith("mailto:")) return track("email_click", { cta_location: where });
        else if (href.startsWith("tel:")) return track("phone_click", { cta_location: where });
        else if (href.startsWith("https://wa.me") || href.includes("whatsapp.com")) return track("whatsapp_click", { cta_location: where });

        if (href.startsWith("/templates/") || el.hasAttribute("download")) {
          return track("template_download", { file_name: href.split("/").pop(), cta_location: where });
        }
        let url: URL | null = null;
        try { url = new URL(href, location.href); } catch {}
        if (url && url.host && url.host !== location.host) {
          const host = url.host.replace(/^www\./, "");
          const platform = Object.keys(PROOF_HOSTS).find((h) => host.endsWith(h));
          if (platform) return track("proof_click", { platform: PROOF_HOSTS[platform], cta_location: where });
          return track("outbound_click", { link_domain: host, link_text: label, cta_location: where });
        }
        if (where === "header" || where === "footer") return track("nav_click", { link_text: label, link_url: url?.pathname ?? href, menu: where });
        const looksLikeButton = /rounded-(full|xl)/.test(el.className) && /\b(bg-|border)/.test(el.className);
        if (looksLikeButton || el.dataset.cta !== undefined) return track("cta_click", { cta_text: label, cta_location: where, link_url: url?.pathname ?? href });
        if (url?.pathname && url.pathname !== page) track("link_click", { link_text: label, link_url: url.pathname, cta_location: where });
        return;
      }
      // <button>: skip form submit buttons (form events cover those) and tiny UI controls with no label
      const btn = el as HTMLButtonElement;
      if (btn.type === "submit" && btn.form) return;
      // toggles (FAQ, menus) and controls with their own events are skipped
      if (btn.hasAttribute("aria-expanded") || btn.closest("[data-track='off']")) return;
      track("cta_click", { cta_text: label, cta_location: where, element: "button" });
    };

    const onFocusIn = (e: FocusEvent) => {
      const f = (e.target as HTMLElement)?.closest?.("form");
      if (!f || started.has(f)) return;
      if (f.closest('[role="search"]')) return;
      started.add(f);
      track("form_start", { form: formName(f) });
    };

    const onMessage = (e: MessageEvent) => {
      if (e.origin.includes("calendly.com") && (e.data as { event?: string })?.event === "calendly.event_scheduled") track("consultation_booked");
    };

    document.addEventListener("click", onClick, { capture: true });
    document.addEventListener("focusin", onFocusIn);
    window.addEventListener("message", onMessage);
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      document.removeEventListener("focusin", onFocusIn);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  // Scroll depth, reset on every page change
  useEffect(() => {
    const marks = [25, 50, 75, 90];
    const hit = new Set<number>();
    let raf = 0;
    const check = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max < 400) return; // short pages: not meaningful
      const pct = (window.scrollY / max) * 100;
      for (const m of marks) if (pct >= m && !hit.has(m)) { hit.add(m); track("scroll_depth", { percent: m }); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [pathname]);

  return null;
}
