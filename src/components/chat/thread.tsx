"use client";
import { track } from "@/lib/attribution";

import { useCallback, useEffect, useRef, useState } from "react";
import { FileText, Loader2, Paperclip, Send, X, Download, Smile } from "lucide-react";
import { EmojiPicker } from "./emoji-picker";
import { QuickOptions } from "./quick-options";
import { supabaseBrowser } from "@/lib/supabase/browser";

export type Attachment = { path: string; name: string; size: number; type: string };
export type Message = {
  id: string;
  conversation_id: string;
  sender_id: string;
  sender_role: "customer" | "admin";
  body: string;
  attachments: Attachment[];
  created_at: string;
};

const MAX_BYTES = 50 * 1024 * 1024;
const fmtSize = (n: number) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
const fmtTime = (iso: string) => {
  const d = new Date(iso);
  const today = new Date().toDateString() === d.toDateString();
  return today ? d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : d.toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
};
const safeName = (n: string) => n.replace(/[^\w.\-]+/g, "_").slice(-80);

function AttachmentView({ a, mine }: { a: Attachment; mine: boolean }) {
  const [view, setView] = useState<string | null>(null);
  const [dl, setDl] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    const bucket = supabaseBrowser().storage.from("shx-chat");
    bucket.createSignedUrl(a.path, 3600).then(({ data }) => live && setView(data?.signedUrl ?? null));
    // Separate URL that forces a download with the original file name.
    bucket.createSignedUrl(a.path, 3600, { download: a.name }).then(({ data }) => live && setDl(data?.signedUrl ?? null));
    return () => {
      live = false;
    };
  }, [a.path, a.name]);
  const btn = `inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${mine ? "bg-white/20 hover:bg-white/30" : "bg-electric/20 text-sky hover:bg-electric hover:text-white"}`;
  return (
    <div className="space-y-1.5">
      {a.type.startsWith("image/") && view ? (
        <a href={view} target="_blank" rel="noopener noreferrer" className="block">
          {/* eslint-disable-next-line @next/next/no-img-element -- short-lived signed URL */}
          <img src={view} alt={a.name} className="max-h-56 rounded-lg border border-white/10 object-contain" />
        </a>
      ) : (
        <div className="flex items-center gap-2 rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-xs">
          <FileText className="size-4 shrink-0" />
          <span className="min-w-0 flex-1 truncate">{a.name}</span>
          <span className="opacity-70">{fmtSize(a.size)}</span>
        </div>
      )}
      <a href={dl ?? undefined} download={a.name} className={btn} aria-label={`Download ${a.name}`}>
        <Download className="size-3.5" /> Download{a.type.startsWith("image/") ? ` · ${fmtSize(a.size)}` : ""}
      </a>
    </div>
  );
}

export function Thread({ conversationId, role, userId, peerName, compact = false }: { conversationId: string; role: "customer" | "admin"; userId: string; peerName: string; compact?: boolean }) {
  const sb = supabaseBrowser();
  const [messages, setMessages] = useState<Message[] | null>(null);
  const [text, setText] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const [emoji, setEmoji] = useState(false);

  const insert = (t: string) => {
    const el = textRef.current;
    if (!el) return setText((v) => v + t);
    const start = el.selectionStart ?? text.length, end = el.selectionEnd ?? text.length;
    const next = text.slice(0, start) + t + text.slice(end);
    setText(next);
    requestAnimationFrame(() => {
      el.focus();
      el.selectionStart = el.selectionEnd = start + t.length;
    });
  };

  const markRead = useCallback(() => {
    sb.rpc("shx_mark_read", { conv: conversationId }).then(() => {});
  }, [sb, conversationId]);

  useEffect(() => {
    let live = true;
    sb.from("shx_messages")
      .select("*")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true })
      .limit(500)
      .then(({ data }) => {
        if (live) setMessages((data as Message[]) ?? []);
      });
    markRead();
    const channel = sb
      .channel(`shx-thread-${conversationId}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "shx_messages", filter: `conversation_id=eq.${conversationId}` }, (payload) => {
        const m = payload.new as Message;
        setMessages((prev) => (prev && !prev.some((x) => x.id === m.id) ? [...prev, m] : prev));
        if (m.sender_id !== userId) markRead();
      })
      .subscribe();
    return () => {
      live = false;
      sb.removeChannel(channel);
    };
  }, [sb, conversationId, userId, markRead]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages?.length]);

  function pick(list: FileList | null) {
    if (!list) return;
    const next = [...files];
    for (const f of Array.from(list)) {
      if (f.size > MAX_BYTES) {
        setError(`${f.name} is larger than 50 MB.`);
        continue;
      }
      if (next.length < 5) next.push(f);
    }
    setFiles(next);
    if (fileRef.current) fileRef.current.value = "";
  }

  async function send(e?: React.FormEvent, override?: string) {
    e?.preventDefault();
    const body = (override ?? text).trim();
    const sendFiles = override ? [] : files;
    if (!body && sendFiles.length === 0) return;
    track("live_chat_message", { attachments: sendFiles.length });
    setSending(true);
    setError(null);
    try {
      const attachments: Attachment[] = [];
      for (const f of sendFiles) {
        const path = `${conversationId}/${crypto.randomUUID()}-${safeName(f.name)}`;
        const { error } = await sb.storage.from("shx-chat").upload(path, f, { contentType: f.type || "application/octet-stream", upsert: false });
        if (error) throw new Error(`Couldn't upload ${f.name}: ${error.message}`);
        attachments.push({ path, name: f.name, size: f.size, type: f.type || "application/octet-stream" });
      }
      const { data, error } = await sb
        .from("shx_messages")
        .insert({ conversation_id: conversationId, sender_id: userId, sender_role: role, body, attachments })
        .select()
        .single();
      if (error) throw new Error(error.message);
      setMessages((prev) => (prev && !prev.some((x) => x.id === data.id) ? [...prev, data as Message] : prev));
      if (!override) {
        setText("");
        setFiles([]);
      }
      // Email alert (throttled server-side to one per conversation every 10 minutes).
      const { data: s } = await sb.auth.getSession();
      fetch("/api/chat/alert", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${s.session?.access_token ?? ""}` },
        body: JSON.stringify({ conversationId }),
        keepalive: true,
      }).catch(() => {});
    } catch (err) {
      setError(err instanceof Error ? err.message : "Message not sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className={`min-h-0 flex-1 space-y-3 overflow-y-auto ${compact ? "px-3 py-3" : "px-4 py-5 md:px-6"}`} aria-live="polite">
        {messages === null ? (
          <p className="flex items-center gap-2 text-sm text-muted"><Loader2 className="size-4 animate-spin" /> Loading messages…</p>
        ) : messages.length === 0 ? (
          <div className="mx-auto max-w-sm py-10 text-center text-sm text-muted">
            {role === "customer" ? (
              <>
                <p className="text-base font-semibold text-ink">Say hello 👋</p>
                <p className="mt-2">Tell us about your business and what you&apos;d like to automate. Shahid usually replies within a few hours (Mon–Fri).</p>
              </>
            ) : (
              <p>No messages yet.</p>
            )}
          </div>
        ) : (
          messages.map((m) => {
            const mine = m.sender_id === userId;
            return (
              <div key={m.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] space-y-2 rounded-2xl px-3.5 py-2 text-sm ${compact ? "" : "md:max-w-[70%]"} ${mine ? "rounded-br-md bg-electric text-white" : "rounded-bl-md border border-line bg-navy-700 text-ink"}`}>
                  {!mine && <p className="text-[11px] font-semibold text-sky">{m.sender_role === "admin" ? "Shahid · Shahidex" : peerName}</p>}
                  {m.body && <p className="whitespace-pre-wrap break-words leading-relaxed">{m.body}</p>}
                  {m.attachments?.map((a) => <AttachmentView key={a.path} a={a} mine={mine} />)}
                  <p className={`text-right text-[10.5px] ${mine ? "text-white/70" : "text-muted"}`}>{fmtTime(m.created_at)}</p>
                </div>
              </div>
            );
          })
        )}
        <div ref={endRef} />
      </div>

      <form onSubmit={send} aria-label="Live chat message" data-form="live_chat" className={`border-t border-line bg-navy-900/60 ${compact ? "p-2.5" : "p-3 md:p-4"}`}>
        <QuickOptions role={role} onSend={(t) => send(undefined, t)} onInsert={insert} />
        {files.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-2">
            {files.map((f, i) => (
              <span key={i} className="flex items-center gap-1.5 rounded-full border border-line bg-navy-800 px-3 py-1 text-xs text-muted">
                <Paperclip className="size-3" /> <span className="max-w-[160px] truncate">{f.name}</span> {fmtSize(f.size)}
                <button type="button" aria-label={`Remove ${f.name}`} onClick={() => setFiles(files.filter((_, j) => j !== i))}><X className="size-3.5 hover:text-ink" /></button>
              </span>
            ))}
          </div>
        )}
        {error && <p role="alert" className="mb-2 text-xs text-danger">{error}</p>}
        <div className="relative flex items-end gap-1.5">
          {emoji && <EmojiPicker onPick={(e) => insert(e)} onClose={() => setEmoji(false)} />}
          <input ref={fileRef} type="file" multiple className="hidden" onChange={(e) => pick(e.target.files)} accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.csv,.txt,.ppt,.pptx,.zip,.json" />
          <button type="button" onClick={() => setEmoji((v) => !v)} aria-label="Add emoji" aria-expanded={emoji} className="grid size-10 shrink-0 place-items-center rounded-full text-muted transition hover:bg-white/5 hover:text-ink">
            <Smile className="size-5" />
          </button>
          <button type="button" onClick={() => fileRef.current?.click()} aria-label="Attach files" className="grid size-10 shrink-0 place-items-center rounded-full text-muted transition hover:bg-white/5 hover:text-ink">
            <Paperclip className="size-5" />
          </button>
          <textarea
            ref={textRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            rows={text.includes("\n") ? Math.min(6, text.split("\n").length) : 1}
            maxLength={5000}
            placeholder="Write a message…"
            aria-label="Message"
            className="max-h-40 min-h-10 min-w-0 flex-1 resize-none rounded-2xl border border-line bg-navy-800 px-4 py-2.5 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-sky"
          />
          <button type="submit" disabled={sending || (!text.trim() && files.length === 0)} aria-label="Send" className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-r from-electric to-sky text-white transition disabled:opacity-50">
            {sending ? <Loader2 className="size-5 animate-spin" /> : <Send className="size-5" />}
          </button>
        </div>
        <p className={`mt-1.5 hidden text-[11px] text-muted ${compact ? "" : "md:block"}`}>Enter to send · Shift+Enter for a new line · Files up to 50 MB</p>
      </form>
    </div>
  );
}
