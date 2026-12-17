"use client";

import { Download, LoaderCircle } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { track } from "@/lib/attribution";

/** Email-for-download form. Uses the newsletter endpoint, so the subscriber can unsubscribe any time. */
export function GatedDownload({ file, fileName, source }: { file: string; fileName: string; source: string }) {
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: f.get("email"), source, hp: f.get("hp") || "" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setState("done");
      track("generate_lead", { method: "template_download", source });
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-2xl border border-success/30 bg-success/10 p-5" role="status">
        <p className="font-semibold text-ink">Thanks! Your download is ready.</p>
        <a href={file} download={fileName} className="mt-3 inline-flex items-center gap-2 rounded-full bg-electric px-5 py-2.5 text-sm font-semibold text-white hover:bg-electric/90">
          <Download className="size-4" aria-hidden /> Download {fileName}
        </a>
        <p className="mt-3 text-xs text-muted">Using Google Sheets? Open Google Drive, choose New &gt; File upload, then open the file with Google Sheets.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-2" aria-label={`Download form: ${source}`} data-form={`download_${source}`}>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={`${id}-email`} className="sr-only">Email address</label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your work email"
          className="h-12 min-w-0 flex-1 rounded-xl border border-line bg-white/95 px-4 text-sm text-navy-900 placeholder:text-slate-500 focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/30"
        />
        <input name="hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <button disabled={state === "sending"} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-electric px-5 text-sm font-semibold text-white hover:bg-electric/90 disabled:opacity-60">
          {state === "sending" ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : <Download className="size-4" aria-hidden />}
          Get the free tracker
        </button>
      </div>
      <p className="text-xs leading-snug text-muted">We&apos;ll also send occasional automation tips. Unsubscribe any time. See our <a href="/privacy-policy" className="underline">privacy policy</a>.</p>
      {state === "error" && <p role="alert" className="text-sm text-danger">{msg}</p>}
    </form>
  );
}
