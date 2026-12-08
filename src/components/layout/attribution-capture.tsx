"use client";
import { useEffect } from "react";
import { captureFirstTouch, track } from "@/lib/attribution";

/** Records first-touch attribution and fires consultation-intent / booking conversion events. */
export function AttributionCapture() {
  useEffect(() => {
    captureFirstTouch();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (href.startsWith("/book-a-call")) track("book_call_click", { page: location.pathname });
      else if (href.includes("calendly.com") || href.includes("calendar.app.google") || href.includes("appointments/schedules")) track("calendly_click", { page: location.pathname });
      else if (href.includes("contra.com")) track("begin_checkout", { page: location.pathname, link: href });
      else if (href.startsWith("mailto:")) track("email_click", { page: location.pathname });
      else if (href.startsWith("tel:")) track("phone_click", { page: location.pathname });
    };
    const onMessage = (e: MessageEvent) => {
      if (e.origin.includes("calendly.com") && (e.data as { event?: string })?.event === "calendly.event_scheduled") track("consultation_booked", { page: location.pathname });
    };
    document.addEventListener("click", onClick);
    window.addEventListener("message", onMessage);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("message", onMessage);
    };
  }, []);
  return null;
}
