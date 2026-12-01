"use client";

import { AlertCircle, MailCheck } from "lucide-react";
import { useState } from "react";

export type Verification = ReturnType<typeof useEmailVerification>;

/**
 * Two-click email verification: first submit sends a 6-digit code (only if the server has email
 * verification enabled), second submit includes the code. If the server says verification isn't
 * required, `ensure()` resolves to "ready" immediately so the form submits in one click.
 */
export function useEmailVerification() {
  const [token, setToken] = useState("");
  const [code, setCode] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [skip, setSkip] = useState(false);

  async function send(email: string) {
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Couldn't send the code.");
      if (!data.required) {
        setSkip(true);
        return "ready" as const;
      }
      setToken(data.token);
      setSentTo(email.toLowerCase());
      setCode("");
      return "code-sent" as const;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Couldn't send the code.");
      return "error" as const;
    } finally {
      setSending(false);
    }
  }

  /** Call on submit. Returns "ready" when the form may be submitted now. */
  async function ensure(email: string): Promise<"ready" | "code-sent" | "error" | "need-code"> {
    if (skip) return "ready";
    if (token && sentTo === email.toLowerCase()) {
      if (!/^\d{6}$/.test(code)) {
        setError("Enter the 6-digit code from your email");
        return "need-code";
      }
      return "ready";
    }
    return send(email);
  }

  const payload = () => (token ? { verify_token: token, verify_code: code } : {});
  const awaitingCode = Boolean(token) && !skip;
  return { ensure, send, payload, awaitingCode, code, setCode, sentTo, error, setError, sending, reset: () => { setToken(""); setCode(""); setSentTo(""); } };
}

export function CodeField({ v, idPrefix = "" }: { v: Verification; idPrefix?: string }) {
  if (!v.awaitingCode) return null;
  const id = `${idPrefix}verify_code`;
  return (
    <div className="rounded-2xl border border-sky/30 bg-electric/10 p-4">
      <label htmlFor={id} className="flex items-center gap-2 text-sm font-semibold text-ink">
        <MailCheck className="size-4 text-sky" /> Enter the 6-digit code we sent to {v.sentTo}
      </label>
      <input
        id={id}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        value={v.code}
        onChange={(e) => { v.setCode(e.target.value.replace(/\D/g, "").slice(0, 6)); v.setError(""); }}
        placeholder="••••••"
        className="mt-3 h-12 w-40 rounded-xl border border-line bg-navy-900/70 px-4 text-center font-mono text-xl tracking-[0.4em] text-ink focus:border-sky focus:outline-none"
        autoFocus
      />
      {v.error && <p className="mt-2 flex items-center gap-1 text-xs text-danger"><AlertCircle className="size-3.5" /> {v.error}</p>}
      <p className="mt-2 text-xs text-muted">
        Didn&apos;t get it? Check spam, or{" "}
        <button type="button" disabled={v.sending} onClick={() => v.send(v.sentTo)} className="font-semibold text-sky hover:underline disabled:opacity-50">send a new code</button>.
      </p>
    </div>
  );
}
