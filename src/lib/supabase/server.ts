import "server-only";

/**
 * Minimal server-only Supabase client.
 *
 * The website never reads or writes CRM tables directly. It calls two
 * SECURITY DEFINER Postgres functions (public.shx_submit_lead /
 * public.shx_log_automation) that only run when given SUPABASE_RPC_SECRET,
 * a server-only shared secret also stored in shahidex_private.app_config.
 *
 * The API key can be the project's publishable key (default) or the
 * service-role key — either way the secret is what authorises the write.
 * `server-only` makes the build fail if this module is imported client-side.
 */
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_PUBLISHABLE_KEY;
const rpcSecret = process.env.SUPABASE_RPC_SECRET;

export const supabaseConfigured = () => Boolean(url && key && rpcSecret);

export async function rpc<T>(fn: string, args: Record<string, unknown>): Promise<T> {
  if (!url || !key || !rpcSecret) throw new Error("Supabase is not configured");
  const res = await fetch(`${url}/rest/v1/rpc/${fn}`, {
    method: "POST",
    cache: "no-store",
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ p_secret: rpcSecret, ...args }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const text = await res.text();
  return (text ? JSON.parse(text) : null) as T;
}
