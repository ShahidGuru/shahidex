"use client";

import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { authConfigured, supabaseBrowser } from "@/lib/supabase/browser";

/** Current Supabase session; `undefined` while loading, `null` when signed out. */
export function useSession() {
  const [session, setSession] = useState<Session | null | undefined>(() => (authConfigured() ? undefined : null));
  useEffect(() => {
    if (!authConfigured()) return;
    const sb = supabaseBrowser();
    sb.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);
  return session;
}
