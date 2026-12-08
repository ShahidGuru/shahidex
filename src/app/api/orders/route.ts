import { sourceLabel } from "@/lib/ai-referral";
import { NextResponse } from "next/server";
import { isBotRequest } from "@/lib/security/bot";
import { orderSchema } from "@/lib/validation";
import { clientIp, rateLimit, sameOrigin } from "@/lib/security/rate-limit";
import { rpc, supabaseConfigured } from "@/lib/supabase/server";
import { services } from "@/content/services";
import { servicePricing, priceLabel } from "@/content/service-pricing";
import { customerEmailHtml, notifyOwnerAndCustomer, quickInvoiceHtml } from "@/lib/notify";
import { sendAutomationEvent } from "@/lib/automation/n8n";
import { checkChallenge, verificationEnabled } from "@/lib/verify";
import { site } from "@/config/site";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (await isBotRequest()) return NextResponse.json({ error: "Automated submissions are blocked. If you are a person, please message us on WhatsApp." }, { status: 403 });
  const rl = rateLimit(`order:${clientIp(req)}`, 5, 10 * 60_000);
  if (!rl.ok) return NextResponse.json({ error: "Too many submissions. Please try again later." }, { status: 429 });

  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const parsed = orderSchema.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: "Please check the highlighted fields.", fields: parsed.error.flatten().fieldErrors }, { status: 422 });
  const o = parsed.data;
  if (o.hp || (o.started_at && Date.now() - o.started_at < 2000)) return NextResponse.json({ ok: true, ref: "SHX-RECEIVED" });

  if (verificationEnabled() && o.verify_token && !checkChallenge(o.email, o.verify_code, o.verify_token)) {
    return NextResponse.json({ error: "That code is incorrect or has expired.", fields: { verify_code: ["That code is incorrect or has expired"] } }, { status: 422 });
  }
  if (verificationEnabled() && !o.verify_token) return NextResponse.json({ error: "Please verify your email first.", code: "verify_required" }, { status: 422 });

  // Price and package come from the server-side catalogue, never from the client.
  const svc = services.find((s) => s.slug === o.service_slug);
  const pkg = servicePricing[o.service_slug]?.find((p) => p.name === o.package_name);
  if (!svc || !pkg) return NextResponse.json({ error: "That package is no longer available. Please refresh the page." }, { status: 422 });
  if (!supabaseConfigured()) return NextResponse.json({ error: "Online orders aren't connected yet.", code: "not_configured", fallbackEmail: site.contact.email }, { status: 503 });

  let id: string, ref: string;
  try {
    const [row] = await rpc<{ order_id: string; order_ref: string }[]>("shx_submit_order", {
      p_order: { ...o, service_title: svc.title, package_price: pkg.price, billing: pkg.billing },
    });
    id = row.order_id;
    ref = row.order_ref;
  } catch (e) {
    console.error("order insert failed", e);
    return NextResponse.json({ error: "We couldn't save your order. Please try again or message us on WhatsApp." }, { status: 500 });
  }

  const price = priceLabel(pkg);
  const rows: [string, string | undefined | null][] = [
    ["Order", ref], ["Service", svc.title], ["Package", `${pkg.name} — ${price}`], ["Name", o.full_name], ["Email", o.email],
    ["WhatsApp", o.whatsapp], ["Company", o.company], ["Country", o.country], ["Notes", o.notes], ["Page", o.landing_page],
    ["Found us via", sourceLabel(o.attribution?.referrer, o.attribution?.utm_source)],
  ];
  const whatsappText = `🛒 New order ${ref}\n${svc.title} — ${pkg.name} (${price})\n${o.full_name} · ${o.email}${o.whatsapp ? ` · ${o.whatsapp}` : ""}${o.country ? `\nCountry: ${o.country}` : ""}${o.notes ? `\nNotes: ${o.notes}` : ""}`;

  const notified = await notifyOwnerAndCustomer({
    subject: `New order ${ref} · ${svc.title} — ${pkg.name} (${price})`,
    rows,
    whatsappText,
    ownerExtraHtml: quickInvoiceHtml({
      name: o.full_name, email: o.email, company: o.company,
      line: `${svc.title} — ${pkg.name}${pkg.billing === "monthly" ? " — first month" : ""} (order ${ref})`,
      amount: pkg.price,
    }),
    customer: {
      email: o.email,
      name: o.full_name,
      subject: `Order ${ref} confirmed — ${svc.title} (${pkg.name})`,
      html: customerEmailHtml(o.full_name, `Thank you for choosing the ${pkg.name} package for ${svc.title}. Next, we'll confirm the scope with you and send your invoice securely via Contra.`, rows.slice(0, 3), site.contact.whatsapp, { heading: `Your order ${ref} is confirmed`, preheader: `We've received your ${pkg.name} order — here's what happens next.` }),
    },
  });
  await Promise.allSettled([
    rpc("shx_order_notified", { p_order_id: id, p_notified: notified }),
    sendAutomationEvent("order.created", { ref, service: svc.slug, package: pkg.name, price: pkg.price, billing: pkg.billing, email: o.email, whatsapp: o.whatsapp ?? null }, `order-${id}`),
  ]);
  return NextResponse.json({ ok: true, ref });
}
