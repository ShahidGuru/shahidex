"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { supabaseBrowser } from "@/lib/supabase/browser";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const sb = supabaseBrowser();
    const code = new URLSearchParams(window.location.search).get("code");
    (async () => {
      if (code && !(await sb.auth.getSession()).data.session) await sb.auth.exchangeCodeForSession(code);
      const { data } = await sb.auth.getSession();
      if (data.session) setReady(true);
      else setError("This reset link has expired. Request a new one from the log-in page.");
    })();
  }, []);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    setBusy(true);
    const { error } = await supabaseBrowser().auth.updateUser({ password });
    setBusy(false);
    if (error) return setError(error.message);
    router.replace("/messages");
  }

  return (
    <AuthShell title="Set a new password" text="Choose a password with at least 8 characters.">
      <form onSubmit={save} className="space-y-4">
        <input
          type="password"
          className="h-12 w-full rounded-xl border border-line bg-navy-900/70 px-4 text-sm text-ink outline-none focus:border-sky focus:ring-2 focus:ring-sky/30"
          placeholder="New password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={!ready}
        />
        {error && <p role="alert" className="text-sm text-danger">{error}</p>}
        <Button type="submit" size="lg" className="w-full" disabled={!ready || busy}>
          {busy && <Loader2 className="size-5 animate-spin" />} Save password
        </Button>
      </form>
    </AuthShell>
  );
}
