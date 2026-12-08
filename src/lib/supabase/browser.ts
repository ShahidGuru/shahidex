"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Browser Supabase client for customer accounts + chat.
 * Uses the publishable key only; every table is protected by row-level security
 * (customers see only their own conversation, the owner sees all — see
 * supabase/migrations/*_shahidex_chat.sql).
 */
let client: SupabaseClient | null = null;

export const authConfigured = () => Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);

export function supabaseBrowser(): SupabaseClient {
  if (!client) {
    client = createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
      auth: { flowType: "pkce", detectSessionInUrl: true, persistSession: true, autoRefreshToken: true },
    });
  }
  return client;
}

/** Where to send people after they sign in (kept across the OAuth / email round-trip). */
const NEXT_KEY = "shx_auth_next";
export const rememberNext = (path: string) => {
  try {
    if (path.startsWith("/") && !path.startsWith("//")) sessionStorage.setItem(NEXT_KEY, path);
  } catch {}
};
export const takeNext = () => {
  try {
    const v = sessionStorage.getItem(NEXT_KEY);
    sessionStorage.removeItem(NEXT_KEY);
    return v && v.startsWith("/") && !v.startsWith("//") ? v : "/messages";
  } catch {
    return "/messages";
  }
};
export const callbackUrl = () => `${window.location.origin}/auth/callback`;
