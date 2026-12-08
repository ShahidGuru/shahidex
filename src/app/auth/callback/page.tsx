"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { supabaseBrowser, takeNext } from "@/lib/supabase/browser";

/**
 * Landing page for Google sign-in, email confirmation and magic links.
 * The browser client exchanges the ?code= (PKCE) for a session automatically.
 */
export default function AuthCallback() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const err = params.get("error_description") || hash.get("error_description");
    if (err) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- show the provider's error once
      setError(err);
      return;
    }
    const sb = supabaseBrowser();
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      router.replace(takeNext());
    };
    const { data } = sb.auth.onAuthStateChange((_e, session) => session && go());
    (async () => {
      const code = params.get("code");
      if (code) {
        const { data: s } = await sb.auth.getSession();
        if (!s.session) {
          const { error } = await sb.auth.exchangeCodeForSession(code);
          if (error && !(await sb.auth.getSession()).data.session) return setError("This link has expired or was already used. Please log in again.");
        }
      }
      const { data: s2 } = await sb.auth.getSession();
      if (s2.session) go();
    })();
    const t = setTimeout(async () => {
      if (!done && !(await sb.auth.getSession()).data.session) setError("We couldn't complete sign-in. Please try again.");
    }, 10000);
    return () => {
      data.subscription.unsubscribe();
      clearTimeout(t);
    };
  }, [router]);

  return (
    <section className="container-x grid min-h-[70dvh] place-items-center pt-28">
      {error ? (
        <div className="max-w-md text-center">
          <p className="text-lg font-semibold text-ink">Sign-in didn&apos;t complete</p>
          <p className="mt-2 text-sm text-muted">{error}</p>
          <Link href="/login" className="mt-6 inline-block rounded-full bg-electric px-6 py-3 text-sm font-semibold text-white">Back to log in</Link>
        </div>
      ) : (
        <p className="flex items-center gap-3 text-muted"><Loader2 className="size-5 animate-spin text-sky" /> Signing you in…</p>
      )}
    </section>
  );
}
