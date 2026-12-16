"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MessageSquare, UserRound } from "lucide-react";
import { useSession } from "./use-session";
import { supabaseBrowser } from "@/lib/supabase/browser";

/** Header entry: "Log in" for visitors, "Messages" (with unread count) for signed-in customers and the owner. */
export function AccountButton({ variant = "header" }: { variant?: "header" | "drawer" }) {
  const session = useSession();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    if (!session) return;
    const sb = supabaseBrowser();
    const load = async () => {
      const { data: isAdmin } = await sb.rpc("shx_is_admin");
      const { data } = await sb.from("shx_conversations").select("customer_unread,admin_unread").limit(500);
      setUnread((data ?? []).reduce((n: number, c: { customer_unread: number; admin_unread: number }) => n + (isAdmin ? c.admin_unread : c.customer_unread), 0));
    };
    load();
    const ch = sb.channel("shx-unread").on("postgres_changes", { event: "UPDATE", schema: "public", table: "shx_conversations" }, () => load()).subscribe();
    return () => {
      sb.removeChannel(ch);
    };
  }, [session]);

  const signedIn = Boolean(session);
  const href = signedIn ? "/messages" : "/login";
  const label = signedIn ? "Messages" : "Sign in";

  if (variant === "drawer") {
    return (
      <Link href={href} className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-lg font-semibold text-ink hover:bg-navy-800">
        {signedIn ? <MessageSquare className="size-5 text-sky" /> : <UserRound className="size-5 text-sky" />}
        {signedIn ? "Messages" : "Sign in / Create account"}
        {unread > 0 && <span className="rounded-full bg-electric px-2 text-xs font-bold text-white">{unread}</span>}
      </Link>
    );
  }
  return (
    <Link
      href={href}
      aria-label={unread ? `${label}, ${unread} unread` : label}
      title={label}
      className="relative inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full border border-sky/50 bg-electric/10 px-3 text-sm font-semibold text-ink transition hover:bg-electric hover:text-white sm:h-11 sm:px-4 xl:px-3"
    >
      {signedIn ? <MessageSquare className="size-4" /> : <UserRound className="size-4" />}
      <span className="xl:sr-only">{label}</span>
      {unread > 0 && <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-electric px-1 text-[10px] font-bold text-white">{unread}</span>}
    </Link>
  );
}
