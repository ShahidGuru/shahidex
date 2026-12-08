"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authConfigured, callbackUrl, rememberNext, supabaseBrowser, takeNext } from "@/lib/supabase/browser";

type Mode = "login" | "signup";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="size-5" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

/**
 * One simple sign-in form: Google first, then email + password.
 * "Email me a sign-in link" is a small text option, not a separate tab.
 * `compact` is the version shown inside the floating messenger (switches mode in place).
 */
export function AuthForm({ mode: initialMode, compact = false, onDone }: { mode: Mode; compact?: boolean; onDone?: () => void }) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<string | null>(null);
  const [googleOn, setGoogleOn] = useState(false);

  useEffect(() => {
    if (!compact) {
      const next = new URLSearchParams(window.location.search).get("next");
      if (next) rememberNext(next);
    }
    if (!authConfigured()) return;
    fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY! } })
      .then((r) => r.json())
      .then((j) => setGoogleOn(Boolean(j?.external?.google)))
      .catch(() => {});
    if (!compact)
      supabaseBrowser()
        .auth.getSession()
        .then(({ data }) => data.session && router.replace(takeNext()));
  }, [router, compact]);

  if (!authConfigured()) return <p className="text-sm text-muted">Accounts are being set up. Please use the contact form or WhatsApp for now.</p>;

  const sb = supabaseBrowser();
  const fail = (m: string) => {
    setError(m);
    setBusy(null);
  };
  const finish = () => {
    if (onDone) onDone();
    else router.replace(takeNext());
  };
  const isSignup = mode === "signup";
  const emailOk = /^\S+@\S+\.\S+$/.test(email);
  const backHere = () => compact && rememberNext(window.location.pathname + "?chat=open");

  async function google() {
    setError(null);
    setBusy("google");
    backHere();
    const { error } = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: callbackUrl() } });
    if (error) fail(error.message);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSent(null);
    if (!emailOk) return fail("Enter a valid email address.");
    if (password.length < 8) return fail("Password must be at least 8 characters.");
    setBusy("password");
    if (isSignup) {
      backHere();
      const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: callbackUrl(), data: { full_name: name } } });
      if (error) return fail(error.message);
      setBusy(null);
      if (data.session) return finish();
      return setSent(`Check your inbox — we sent a confirmation link to ${email}.`);
    }
    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) return fail(error.message === "Invalid login credentials" ? "Wrong email or password. New here? Create an account below." : error.message);
    finish();
  }

  async function magic() {
    setError(null);
    setSent(null);
    if (!emailOk) return fail("Type your email above first.");
    setBusy("magic");
    backHere();
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: callbackUrl(), shouldCreateUser: true, data: name ? { full_name: name } : undefined } });
    if (error) return fail(error.message);
    setBusy(null);
    setSent(`Sign-in link sent to ${email}. Open it to continue.`);
  }

  async function forgot() {
    setError(null);
    if (!emailOk) return fail("Type your email above first.");
    setBusy("reset");
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
    if (error) return fail(error.message);
    setBusy(null);
    setSent(`If an account exists for ${email}, a reset link is on its way.`);
  }

  const field = `w-full rounded-xl border border-line bg-navy-900/70 px-4 text-sm text-ink placeholder:text-muted/70 outline-none transition focus:border-sky focus:ring-2 focus:ring-sky/30 ${compact ? "h-11" : "h-12"}`;
  const switchMode = (m: Mode) => {
    setMode(m);
    setError(null);
    setSent(null);
  };

  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      {googleOn && (
        <>
          <button
            type="button"
            onClick={google}
            disabled={!!busy}
            className={`flex w-full items-center justify-center gap-3 rounded-full bg-white text-sm font-semibold text-[#1f1f1f] shadow transition hover:bg-white/90 disabled:opacity-60 ${compact ? "h-11" : "h-12"}`}
          >
            {busy === "google" ? <Loader2 className="size-5 animate-spin" /> : <GoogleIcon />}
            Continue with Google
          </button>
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-muted">
            <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
          </div>
        </>
      )}

      <form onSubmit={submit} className="space-y-2.5" noValidate>
        {isSignup && <input aria-label="Full name" className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name" />}
        <input aria-label="Email" className={field} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="Email address" required />
        <input
          aria-label="Password"
          className={field}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete={isSignup ? "new-password" : "current-password"}
          placeholder={isSignup ? "Create a password (8+ characters)" : "Password"}
          required
        />

        {error && <p role="alert" className="rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-xs text-danger">{error}</p>}
        {sent && (
          <p role="status" className="flex gap-2 rounded-lg border border-success/40 bg-success/10 px-3 py-2 text-xs text-success">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
            {sent}
          </p>
        )}

        <Button type="submit" size={compact ? "md" : "lg"} className="w-full" disabled={!!busy}>
          {busy === "password" && <Loader2 className="size-5 animate-spin" />}
          {isSignup ? "Create free account" : "Sign in"}
        </Button>
      </form>

      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-muted">
        <button type="button" onClick={magic} disabled={!!busy} className="hover:text-sky hover:underline">
          {busy === "magic" ? "Sending…" : "Email me a sign-in link instead"}
        </button>
        {!isSignup && (
          <>
            <span aria-hidden>·</span>
            <button type="button" onClick={forgot} disabled={!!busy} className="hover:text-sky hover:underline">
              Forgot password?
            </button>
          </>
        )}
      </div>

      <p className="text-center text-sm text-muted">
        {isSignup ? "Already have an account? " : "New here? "}
        {compact ? (
          <button type="button" onClick={() => switchMode(isSignup ? "login" : "signup")} className="font-semibold text-sky hover:underline">
            {isSignup ? "Sign in" : "Create a free account"}
          </button>
        ) : (
          <Link href={isSignup ? "/login" : "/signup"} className="font-semibold text-sky hover:underline">
            {isSignup ? "Sign in" : "Create a free account"}
          </Link>
        )}
      </p>
      {isSignup && (
        <p className="text-center text-[11px] text-muted/80">
          By continuing you agree to our <Link href="/terms" className="underline">Terms</Link> and <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.
        </p>
      )}
    </div>
  );
}
