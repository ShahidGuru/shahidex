"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Mail, KeyRound, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  authConfigured,
  callbackUrl,
  rememberNext,
  supabaseBrowser,
  takeNext,
} from "@/lib/supabase/browser";

type Mode = "login" | "signup";
type Method = "password" | "magic";

const input =
  "h-12 w-full rounded-xl border border-line bg-navy-900/70 px-4 text-sm text-ink placeholder:text-muted/70 outline-none transition focus:border-sky focus:ring-2 focus:ring-sky/30";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.9-5.5 3.9-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.3 14.6 2.3 12 2.3 6.6 2.3 2.3 6.6 2.3 12s4.3 9.7 9.7 9.7c5.6 0 9.3-3.9 9.3-9.5 0-.6-.1-1.1-.2-1.6H12z"
      />
    </svg>
  );
}

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [method, setMethod] = useState<Method>("password");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<string | null>(null);
  const [googleOn, setGoogleOn] = useState(false);

  // Remember ?next= and bounce signed-in visitors straight through.
  useEffect(() => {
    const next = new URLSearchParams(window.location.search).get("next");
    if (next) rememberNext(next);
    if (!authConfigured()) return;
    // Only show "Continue with Google" once the provider is switched on in Supabase.
    fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/settings`, {
      headers: { apikey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY! },
    })
      .then((r) => r.json())
      .then((j) => setGoogleOn(Boolean(j?.external?.google)))
      .catch(() => {});
    supabaseBrowser()
      .auth.getSession()
      .then(({ data }) => {
        if (data.session) router.replace(takeNext());
      });
  }, [router]);

  if (!authConfigured()) {
    return (
      <p className="rounded-xl border border-line bg-navy-800/60 p-5 text-sm text-muted">
        Accounts are being set up. Please use the contact form or WhatsApp for
        now.
      </p>
    );
  }

  const sb = supabaseBrowser();
  const fail = (m: string) => {
    setError(m);
    setBusy(null);
  };

  async function google() {
    setError(null);
    setBusy("google");
    const { error } = await sb.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: callbackUrl() },
    });
    if (error)
      fail(
        error.message.includes("not enabled")
          ? "Google sign-in isn't switched on yet. Please use email for now."
          : error.message,
      );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSent(null);
    if (!/^\S+@\S+\.\S+$/.test(email))
      return fail("Enter a valid email address.");
    if (method === "magic") {
      setBusy("magic");
      const { error } = await sb.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: callbackUrl(),
          shouldCreateUser: true,
          data: name ? { full_name: name } : undefined,
        },
      });
      if (error) return fail(error.message);
      setBusy(null);
      return setSent(
        `We've emailed a sign-in link to ${email}. Open it on this device to continue.`,
      );
    }
    if (password.length < 8)
      return fail("Password must be at least 8 characters.");
    setBusy("password");
    if (mode === "signup") {
      const { data, error } = await sb.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: callbackUrl(), data: { full_name: name } },
      });
      if (error) return fail(error.message);
      setBusy(null);
      if (data.session) return router.replace(takeNext());
      return setSent(
        `Almost there — we've sent a confirmation link to ${email}. Click it to activate your account.`,
      );
    }
    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error)
      return fail(
        error.message === "Invalid login credentials"
          ? "Wrong email or password."
          : error.message,
      );
    router.replace(takeNext());
  }

  async function forgot() {
    setError(null);
    if (!/^\S+@\S+\.\S+$/.test(email))
      return fail(
        "Enter your email above first, then click “Forgot password”.",
      );
    setBusy("reset");
    const { error } = await sb.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) return fail(error.message);
    setBusy(null);
    setSent(
      `If an account exists for ${email}, a password reset link is on its way.`,
    );
  }

  const isSignup = mode === "signup";

  return (
    <div className="space-y-5">
      {googleOn && (
        <>
          <button
            type="button"
            onClick={google}
            disabled={!!busy}
            className="flex h-12 w-full items-center justify-center gap-3 rounded-full border border-line bg-white text-sm font-semibold text-[#1f1f1f] transition hover:bg-white/90 disabled:opacity-60"
          >
            {busy === "google" ? (
              <Loader2 className="size-5 animate-spin" />
            ) : (
              <GoogleIcon />
            )}
            Continue with Google
          </button>

          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-muted">
            <span className="h-px flex-1 bg-line" /> or use email{" "}
            <span className="h-px flex-1 bg-line" />
          </div>
        </>
      )}

      <div
        className="grid grid-cols-2 gap-1 rounded-full border border-line bg-navy-900/60 p-1 text-sm"
        role="tablist"
      >
        {(["password", "magic"] as Method[]).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={method === m}
            onClick={() => setMethod(m)}
            className={`flex items-center justify-center gap-2 rounded-full py-2 font-medium transition ${method === m ? "bg-electric text-white" : "text-muted hover:text-ink"}`}
          >
            {m === "password" ? (
              <KeyRound className="size-4" />
            ) : (
              <Mail className="size-4" />
            )}
            {m === "password" ? "Password" : "Email link"}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="space-y-3" noValidate>
        {isSignup && (
          <label className="block">
            <span className="mb-1.5 block text-sm text-muted">Full name</span>
            <input
              className={input}
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              placeholder="Jane Smith"
            />
          </label>
        )}
        <label className="block">
          <span className="mb-1.5 block text-sm text-muted">Email</span>
          <input
            className={input}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            placeholder="you@company.com"
            required
          />
        </label>
        {method === "password" && (
          <label className="block">
            <span className="mb-1.5 flex items-center justify-between text-sm text-muted">
              Password
              {!isSignup && (
                <button
                  type="button"
                  onClick={forgot}
                  className="text-xs text-sky hover:underline"
                >
                  Forgot password?
                </button>
              )}
            </span>
            <input
              className={input}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={isSignup ? "new-password" : "current-password"}
              placeholder={isSignup ? "At least 8 characters" : "Your password"}
              minLength={8}
              required
            />
          </label>
        )}

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-sm text-danger"
          >
            {error}
          </p>
        )}
        {sent && (
          <p
            role="status"
            className="flex gap-2 rounded-lg border border-success/40 bg-success/10 px-3 py-2 text-sm text-success"
          >
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
            {sent}
          </p>
        )}

        <Button type="submit" size="lg" className="w-full" disabled={!!busy}>
          {busy && busy !== "google" ? (
            <Loader2 className="size-5 animate-spin" />
          ) : null}
          {method === "magic"
            ? "Email me a sign-in link"
            : isSignup
              ? "Create account"
              : "Log in"}
        </Button>
      </form>

      <p className="text-center text-sm text-muted">
        {isSignup ? (
          <>
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-sky hover:underline"
            >
              Log in
            </Link>
          </>
        ) : (
          <>
            New to Shahidex?{" "}
            <Link
              href="/signup"
              className="font-semibold text-sky hover:underline"
            >
              Create an account
            </Link>
          </>
        )}
      </p>
      {isSignup && (
        <p className="text-center text-xs text-muted/80">
          By creating an account you agree to our{" "}
          <Link href="/terms" className="underline">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy-policy" className="underline">
            Privacy Policy
          </Link>
          .
        </p>
      )}
    </div>
  );
}
