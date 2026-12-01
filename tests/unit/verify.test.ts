import { beforeAll, describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));

let mod: typeof import("@/lib/verify");
beforeAll(async () => {
  process.env.VERIFY_SECRET = "test-secret";
  mod = await import("@/lib/verify");
});

describe("email verification codes", () => {
  it("accepts the right code for the right email only", () => {
    const { code, token } = mod.createChallenge("Jane@Acme.io");
    expect(code).toMatch(/^\d{6}$/);
    expect(mod.checkChallenge("jane@acme.io", code, token)).toBe(true);
    expect(mod.checkChallenge("other@acme.io", code, token)).toBe(false);
    const wrong = code === "000000" ? "000001" : "000000";
    expect(mod.checkChallenge("jane@acme.io", wrong, token)).toBe(false);
  });
  it("rejects expired or tampered tokens", () => {
    const { code, token } = mod.createChallenge("a@b.co");
    const [, mac] = token.split(".");
    expect(mod.checkChallenge("a@b.co", code, `${Date.now() - 1}.${mac}`)).toBe(false);
    expect(mod.checkChallenge("a@b.co", code, `${token}x`)).toBe(false);
    expect(mod.checkChallenge("a@b.co", undefined, token)).toBe(false);
  });
});
