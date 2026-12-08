import type { ReactNode } from "react";
import { MessagesSquare, ShieldCheck, Zap } from "lucide-react";

/** Two-column layout shared by /login, /signup and /reset-password. */
export function AuthShell({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section className="container-x grid min-h-[calc(100dvh-80px)] items-center gap-10 pb-16 pt-32 lg:grid-cols-[1fr_440px]">
      <div className="hidden lg:block">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky">Client area</p>
        <h1 className="mt-3 max-w-lg font-display text-4xl font-semibold leading-tight text-ink">Talk to Shahid directly, keep every file and decision in one place.</h1>
        <ul className="mt-8 space-y-4 text-muted">
          <li className="flex gap-3"><MessagesSquare className="size-5 shrink-0 text-sky" /> Real-time chat with the person building your automation.</li>
          <li className="flex gap-3"><Zap className="size-5 shrink-0 text-sky" /> Share screenshots, documents and access notes securely.</li>
          <li className="flex gap-3"><ShieldCheck className="size-5 shrink-0 text-sky" /> Private by default — only you and Shahidex can see your messages.</li>
        </ul>
      </div>
      <div className="rounded-3xl border border-line bg-navy-800/70 p-7 shadow-2xl shadow-black/40 backdrop-blur md:p-9">
        <h2 className="font-display text-2xl font-semibold text-ink">{title}</h2>
        <p className="mt-1.5 text-sm text-muted">{text}</p>
        <div className="mt-7">{children}</div>
      </div>
    </section>
  );
}
