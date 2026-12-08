"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarClock, Loader2, LogOut, MessageSquare, Search } from "lucide-react";
import type { Session } from "@supabase/supabase-js";
import { useSession } from "@/components/auth/use-session";
import { supabaseBrowser } from "@/lib/supabase/browser";
import { Thread } from "./thread";

type Conversation = {
  id: string;
  customer_id: string;
  last_message_at: string | null;
  last_message_preview: string | null;
  last_sender: "customer" | "admin" | null;
  customer_unread: number;
  admin_unread: number;
  created_at: string;
};
type Profile = { id: string; email: string | null; full_name: string | null; company: string | null };

const displayName = (s: Session) => (s.user.user_metadata?.full_name as string) || (s.user.user_metadata?.name as string) || s.user.email?.split("@")[0] || "there";

export function ChatApp() {
  const router = useRouter();
  const session = useSession();
  const [admin, setAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    if (session === null) router.replace("/login?next=/messages");
    if (!session) return;
    const sb = supabaseBrowser();
    // Keep a profile row (name/email) so the owner sees who is writing.
    sb.from("shx_profiles")
      .upsert({ id: session.user.id, email: session.user.email, full_name: displayName(session) }, { onConflict: "id", ignoreDuplicates: false })
      .then(() => {});
    sb.rpc("shx_is_admin").then(({ data }) => setAdmin(Boolean(data)));
  }, [session, router]);

  if (!session || admin === null) {
    return <p className="flex items-center justify-center gap-2 py-24 text-muted"><Loader2 className="size-5 animate-spin text-sky" /> Loading your messages…</p>;
  }
  return admin ? <AdminInbox session={session} /> : <CustomerChat session={session} />;
}

function Frame({ session, title, sub, children }: { session: Session; title: string; sub: string; children: React.ReactNode }) {
  const router = useRouter();
  return (
    <section className="container-x pb-10 pt-28">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink md:text-3xl">{title}</h1>
          <p className="mt-1 text-sm text-muted">{sub}</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="hidden text-muted sm:inline">{session.user.email}</span>
          <button
            onClick={async () => {
              await supabaseBrowser().auth.signOut();
              router.replace("/");
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-muted hover:border-sky hover:text-ink"
          >
            <LogOut className="size-4" /> Log out
          </button>
        </div>
      </div>
      <div className="overflow-hidden rounded-3xl border border-line bg-navy-800/70 shadow-2xl shadow-black/40">{children}</div>
    </section>
  );
}

function CustomerChat({ session }: { session: Session }) {
  const [convId, setConvId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const sb = supabaseBrowser();
    (async () => {
      const { data } = await sb.from("shx_conversations").select("id").eq("customer_id", session.user.id).maybeSingle();
      if (data) return setConvId(data.id);
      const { data: created, error } = await sb.from("shx_conversations").insert({ customer_id: session.user.id }).select("id").single();
      if (created) return setConvId(created.id);
      // Another tab may have created it at the same moment.
      const { data: again } = await sb.from("shx_conversations").select("id").eq("customer_id", session.user.id).maybeSingle();
      if (again) setConvId(again.id);
      else setError(error?.message ?? "Couldn't open your chat.");
    })();
  }, [session.user.id]);

  return (
    <Frame session={session} title={`Hi ${displayName(session)}, chat with Shahidex`} sub="Messages go straight to Shahid. You'll get an email when he replies.">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-electric to-sky font-semibold text-white">S</span>
          <div>
            <p className="text-sm font-semibold text-ink">Shahid Iqbal</p>
            <p className="text-xs text-muted">Founder, Shahidex · usually replies within a few hours</p>
          </div>
        </div>
        <Link href="/book-a-call" className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs text-muted hover:border-sky hover:text-ink sm:inline-flex">
          <CalendarClock className="size-4" /> Book a call
        </Link>
      </div>
      <div className="h-[min(68dvh,640px)]">
        {convId ? (
          <Thread conversationId={convId} role="customer" userId={session.user.id} peerName="Shahidex" />
        ) : error ? (
          <p className="p-6 text-sm text-danger">{error}</p>
        ) : (
          <p className="flex items-center gap-2 p-6 text-sm text-muted"><Loader2 className="size-4 animate-spin" /> Opening chat…</p>
        )}
      </div>
    </Frame>
  );
}

function AdminInbox({ session }: { session: Session }) {
  const [convs, setConvs] = useState<Conversation[] | null>(null);
  const [profiles, setProfiles] = useState<Record<string, Profile>>({});
  const [active, setActive] = useState<string | null>(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    const sb = supabaseBrowser();
    const load = async () => {
      const { data } = await sb.from("shx_conversations").select("*").order("last_message_at", { ascending: false, nullsFirst: false }).limit(300);
      const list = (data as Conversation[]) ?? [];
      setConvs(list);
      const ids = list.map((c) => c.customer_id);
      if (ids.length) {
        const { data: ps } = await sb.from("shx_profiles").select("id,email,full_name,company").in("id", ids);
        setProfiles(Object.fromEntries(((ps as Profile[]) ?? []).map((p) => [p.id, p])));
      }
    };
    load();
    const ch = sb
      .channel("shx-inbox")
      .on("postgres_changes", { event: "*", schema: "public", table: "shx_conversations" }, () => load())
      .subscribe();
    return () => {
      sb.removeChannel(ch);
    };
  }, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!convs) return [];
    if (!s) return convs;
    return convs.filter((c) => {
      const p = profiles[c.customer_id];
      return [p?.full_name, p?.email, p?.company, c.last_message_preview].some((v) => v?.toLowerCase().includes(s));
    });
  }, [convs, profiles, q]);

  const name = (id: string) => profiles[id]?.full_name || profiles[id]?.email || "Customer";
  const totalUnread = convs?.reduce((n, c) => n + c.admin_unread, 0) ?? 0;
  const current = convs?.find((c) => c.id === active);

  return (
    <Frame session={session} title="Inbox" sub={`${convs?.length ?? 0} conversations${totalUnread ? ` · ${totalUnread} unread` : ""}`}>
      <div className="grid h-[min(74dvh,720px)] md:grid-cols-[320px_1fr]">
        <aside className={`min-h-0 flex-col border-r border-line ${active ? "hidden md:flex" : "flex"}`}>
          <label className="m-3 flex items-center gap-2 rounded-full border border-line bg-navy-900/60 px-3">
            <Search className="size-4 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search customers" className="h-10 flex-1 bg-transparent text-sm text-ink outline-none" />
          </label>
          <ul className="min-h-0 flex-1 overflow-y-auto">
            {convs === null && <li className="p-4 text-sm text-muted">Loading…</li>}
            {convs?.length === 0 && <li className="p-4 text-sm text-muted">No conversations yet. They appear here as soon as a customer writes.</li>}
            {filtered.map((c) => (
              <li key={c.id}>
                <button onClick={() => setActive(c.id)} className={`flex w-full gap-3 border-b border-line/60 px-4 py-3 text-left transition hover:bg-white/[0.04] ${active === c.id ? "bg-electric/15" : ""}`}>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-navy-600 text-sm font-semibold uppercase text-ink">{name(c.customer_id).slice(0, 1)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className={`truncate text-sm ${c.admin_unread ? "font-bold text-ink" : "font-medium text-ink/90"}`}>{name(c.customer_id)}</span>
                      {c.last_message_at && <span className="shrink-0 text-[10.5px] text-muted">{new Date(c.last_message_at).toLocaleDateString([], { month: "short", day: "numeric" })}</span>}
                    </span>
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs text-muted">{c.last_sender === "admin" ? "You: " : ""}{c.last_message_preview ?? "No messages yet"}</span>
                      {c.admin_unread > 0 && <span className="grid min-w-5 place-items-center rounded-full bg-electric px-1.5 text-[10px] font-bold text-white">{c.admin_unread}</span>}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
        <div className={`min-h-0 flex-col ${active ? "flex" : "hidden md:flex"}`}>
          {current ? (
            <>
              <div className="flex items-center gap-3 border-b border-line px-5 py-3">
                <button onClick={() => setActive(null)} className="text-sm text-sky md:hidden">← Back</button>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">{name(current.customer_id)}</p>
                  <p className="truncate text-xs text-muted">{profiles[current.customer_id]?.email}</p>
                </div>
              </div>
              <div className="min-h-0 flex-1">
                <Thread key={current.id} conversationId={current.id} role="admin" userId={session.user.id} peerName={name(current.customer_id)} />
              </div>
            </>
          ) : (
            <div className="grid flex-1 place-items-center text-sm text-muted">
              <p className="flex items-center gap-2"><MessageSquare className="size-5" /> Select a conversation</p>
            </div>
          )}
        </div>
      </div>
    </Frame>
  );
}
