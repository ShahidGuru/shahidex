"use client";

import Script from "next/script";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const KEY = "shx-cookie-consent";
type Choice = "granted" | "denied" | null;

/**
 * Cookie preferences + analytics loader.
 * GA4 / Microsoft Clarity load only after the visitor accepts analytics cookies,
 * and only if their IDs are configured.
 */
export function ConsentAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;
  const hasAnalytics = Boolean(gaId || clarityId);
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let stored: Choice = null;
    try {
      stored = (localStorage.getItem(KEY) as Choice) ?? null;
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read persisted preference after hydration
    setChoice(stored);
    setReady(true);
    const reopen = () => setChoice(null);
    window.addEventListener("shx:cookie-settings", reopen);
    return () => window.removeEventListener("shx:cookie-settings", reopen);
  }, []);

  const decide = (c: Exclude<Choice, null>) => {
    try {
      localStorage.setItem(KEY, c);
    } catch {}
    setChoice(c);
  };

  if (!hasAnalytics) return null;

  return (
    <>
      {choice === "granted" && gaId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {choice === "granted" && clarityId && (
        <Script id="clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${clarityId}");`}
        </Script>
      )}
      <AnimatePresence>
        {ready && choice === null && (
          <motion.div
            role="dialog"
            aria-label="Cookie preferences"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="glass fixed inset-x-4 bottom-4 z-[55] mx-auto max-w-xl rounded-2xl p-5 shadow-2xl md:left-6 md:right-auto"
          >
            <p className="text-sm text-muted">
              We use optional analytics cookies to understand how the site is used. Nothing is loaded unless you accept.{" "}
              <Link href="/cookie-policy" className="text-sky underline">Cookie policy</Link>
            </p>
            <div className="mt-4 flex gap-2">
              <button onClick={() => decide("granted")} className="rounded-full bg-electric px-4 py-2 text-sm font-semibold text-white">Accept analytics</button>
              <button onClick={() => decide("denied")} className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink">Decline</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
