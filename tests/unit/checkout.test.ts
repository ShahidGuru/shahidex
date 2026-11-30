import { describe, expect, it } from "vitest";
import { isCheckout } from "@/lib/checkout";

describe("isCheckout", () => {
  it("accepts Contra links", () => {
    expect(isCheckout("https://contra.com/payment-link/abc")).toBe(true);
    expect(isCheckout("https://www.contra.com/products/x")).toBe(true);
  });
  it("rejects empty or foreign links", () => {
    expect(isCheckout("")).toBe(false);
    expect(isCheckout(undefined)).toBe(false);
    expect(isCheckout("https://evil.com/contra.com/")).toBe(false);
    expect(isCheckout("javascript:alert(1)")).toBe(false);
  });
});
