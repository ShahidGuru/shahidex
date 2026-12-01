import { describe, expect, it } from "vitest";
import { orderSchema, normalisePhone } from "@/lib/validation";
import { servicePricing } from "@/content/service-pricing";
import { services } from "@/content/services";
import { withDialCode } from "@/lib/dial-codes";

describe("service pricing catalogue", () => {
  it("every service has its own packages with unique names and positive prices", () => {
    for (const s of services) {
      const pk = servicePricing[s.slug];
      expect(pk, s.slug).toBeTruthy();
      expect(pk.length).toBeGreaterThanOrEqual(3);
      expect(new Set(pk.map((p) => p.name)).size).toBe(pk.length);
      for (const p of pk) expect(p.price).toBeGreaterThan(0);
      expect(pk.filter((p) => p.popular).length).toBeLessThanOrEqual(1);
    }
  });
});

describe("order validation", () => {
  const base = { full_name: "Jane Doe", email: "Jane@Acme.io", service_slug: "seo-services", package_name: "Growth SEO", consent: true as const };
  it("accepts a minimal order and normalises email + WhatsApp", () => {
    const r = orderSchema.safeParse({ ...base, whatsapp: "+44 7700 900123" });
    expect(r.success && r.data.email).toBe("jane@acme.io");
    expect(r.success && r.data.whatsapp).toBe("+447700900123");
  });
  it("rejects bad WhatsApp numbers and missing consent", () => {
    expect(orderSchema.safeParse({ ...base, whatsapp: "12" }).success).toBe(false);
    expect(orderSchema.safeParse({ ...base, consent: false }).success).toBe(false);
  });
  it("completes local numbers with the country dial code", () => {
    expect(normalisePhone(withDialCode("0302 1855995", "Pakistan"))).toBe("+923021855995");
    expect(normalisePhone(withDialCode("07700 900123", "United Kingdom"))).toBe("+447700900123");
  });
});
