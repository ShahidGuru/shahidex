"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ExternalLink, Loader2 } from "lucide-react";
import type { Session } from "@supabase/supabase-js";
import { supabaseBrowser } from "@/lib/supabase/browser";
import { AuthForm } from "@/components/auth/auth-form";
import { Thread, type Message } from "./thread";

export const displayName = (s: Session) => (s.user.user_metadata?.full_name as string) || (s.user.user_metadata?.name as string) || s.user.email?.split("@")[0] || "there";

/** Create (once) and return the signed-in customer's conversation id. */
export function useCustomerConversation(session: Session | null | undefined, enabled = true) {
  const [convId, setConvId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const uid = session?.user.id;
  useEffect(() => {
    if (!uid || !enabled) return;
    const sb = supabaseBrowser();
    (async () => {
      const { data } = await sb.from("shx_conversations").select("id").eq("customer_id", uid).maybeSingle();
      if (data) return setConvId(data.id);
      const { data: created, error } = await sb.from("shx_conversations").insert({ customer_id: uid }).select("id").single();
      if (created) return setConvId(created.id);
      const { data: again } = await sb.from("shx_conversations").select("id").eq("customer_id", uid).maybeSingle();
      if (again) setConvId(again.id);
      else setError(error?.message ?? "Couldn't open your chat.");
    })();
  }, [uid, enabled]);
  return { convId, error };
}

/** Is the signed-in user the owner (admin)? Also keeps a profile row so the owner sees names. */
export function useIsAdmin(session: Session | null | undefined) {
  const [admin, setAdmin] = useState<boolean | null>(null);
  const uid = session?.user.id;
  useEffect(() => {
    if (!session || !uid) return;
    const sb = supabaseBrowser();
    sb.from("shx_profiles").upsert({ id: uid, email: session.user.email, full_name: displayName(session) }, { onConflict: "id" }).then(() => {});
    sb.rpc("shx_is_admin").then(({ data }) => setAdmin(Boolean(data)));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once per user
  }, [uid]);
  return session ? admin : null;
}

/** Calls `onIncoming` for every new message written by someone else (RLS limits this to the user's own chats). */
export function useIncomingMessages(session: Session | null | undefined, onIncoming: (m: Message) => void) {
  const uid = session?.user.id;
  useEffect(() => {
    if (!uid) return;
    const sb = supabaseBrowser();
    const ch = sb
      .channel(`shx-incoming-${uid}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "shx_messages" }, (p) => {
        const m = p.new as Message;
        if (m.sender_id !== uid) onIncoming(m);
      })
      .subscribe();
    return () => {
      sb.removeChannel(ch);
    };
  }, [uid, onIncoming]);
}

type Conv = { id: string; customer_id: string; last_message_preview: string | null; last_sender: string | null; admin_unread: number; last_message_at: string | null };

/** Body of the small floating messenger (the "Messages" tab). */
export function LiveChat({ session, admin }: { session: Session | null | undefined; admin: boolean | null }) {
  if (session === undefined || (session && admin === null)) {
    return <p className="flex flex-1 items-center justify-center gap-2 text-sm text-muted"><Loader2 className="size-4 animate-spin" /> Loading…</p>;
  }
  if (!session) {
    return (
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="mb-4 flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-electric to-sky text-lg font-semibold text-white">S</span>
          <div>
            <p className="text-sm font-semibold text-ink">Chat directly with Shahid</p>
            <p className="text-xs text-muted">Sign in once, then message, share files and pick a package.</p>
          </div>
        </div>
        <AuthForm mode="signup" compact onDone={() => {}} />
      </div>
    );
  }
  return admin ? <AdminMini session={session} /> : <CustomerMini session={session} />;
}

function CustomerMini({ session }: { session: Session }) {
  const { convId, error } = useCustomerConversation(session);
  if (error) return <p className="p-4 text-sm text-danger">{error}</p>;
  if (!convId) return <p className="flex flex-1 items-center justify-center gap-2 text-sm text-muted"><Loader2 className="size-4 animate-spin" /> Opening chat…</p>;
  return (
    <div className="min-h-0 flex-1">
      <Thread conversationId={convId} role="customer" userId={session.user.id} peerName="Shahidex" compact />
    </div>
  );
}

function AdminMini({ session }: { session: Session }) {
  const [convs, setConvs] = useState<Conv[] | null>(null);
  const [names, setNames] = useState<Record<string, string>>({});
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sb = supabaseBrowser();
    const load = async () => {
      const { data } = await sb.from("shx_conversations").select("id,customer_id,last_message_preview,last_sender,admin_unread,last_message_at").order("last_message_at", { ascending: false, nullsFirst: false }).limit(50);
      const list = (data as Conv[]) ?? [];
      setConvs(list);
      if (list.length) {
        const { data: ps } = await sb.from("shx_profiles").select("id,full_name,email").in("id", list.map((c) => c.customer_id));
        setNames(Object.fromEntries((ps ?? []).map((p: { id: string; full_name: string | null; email: string | null }) => [p.id, p.full_name || p.email || "Customer"])));
      }
    };
    load();
    const ch = sb.channel("shx-mini-inbox").on("postgres_changes", { event: "*", schema: "public", table: "shx_conversations" }, () => load()).subscribe();
    return () => {
      sb.removeChannel(ch);
    };
  }, []);

  const current = convs?.find((c) => c.id === active);
  if (current) {
    const n = names[current.customer_id] ?? "Customer";
    return (
      <div className="flex min-h-0 flex-1 flex-col">
        <button onClick={() => setActive(null)} className="flex items-center gap-2 border-b border-line px-3 py-2 text-left text-xs text-sky">
          <ArrowLeft className="size-4" /> <span className="truncate font-semibold text-ink">{n}</span>
        </button>
        <div className="min-h-0 flex-1">
          <Thread key={current.id} conversationId={current.id} role="admin" userId={session.user.id} peerName={n} compact />
        </div>
      </div>
    );
  }
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <ul className="min-h-0 flex-1 overflow-y-auto">
        {convs === null && <li className="p-4 text-sm text-muted">Loading…</li>}
        {convs?.length === 0 && <li className="p-4 text-sm text-muted">No conversations yet.</li>}
        {convs?.map((c) => (
          <li key={c.id}>
            <button onClick={() => setActive(c.id)} className="flex w-full items-center gap-3 border-b border-line/60 px-3 py-2.5 text-left hover:bg-white/[0.04]">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy-600 text-sm font-semibold uppercase text-ink">{(names[c.customer_id] ?? "C").slice(0, 1)}</span>
              <span className="min-w-0 flex-1">
                <span className={`block truncate text-sm ${c.admin_unread ? "font-bold text-ink" : "text-ink/90"}`}>{names[c.customer_id] ?? "Customer"}</span>
                <span className="block truncate text-xs text-muted">{c.last_sender === "admin" ? "You: " : ""}{c.last_message_preview ?? "No messages yet"}</span>
              </span>
              {c.admin_unread > 0 && <span className="grid min-w-5 place-items-center rounded-full bg-electric px-1.5 text-[10px] font-bold text-white">{c.admin_unread}</span>}
            </button>
          </li>
        ))}
      </ul>
      <Link href="/messages" className="flex items-center justify-center gap-1.5 border-t border-line py-2 text-xs text-sky hover:underline">
        Open full inbox <ExternalLink className="size-3.5" />
      </Link>
    </div>
  );
}
