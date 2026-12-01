import "server-only";
import { createHmac, randomInt, timingSafeEqual } from "node:crypto";

/**
 * Stateless email verification codes. The server emails a 6-digit code and returns a signed token
 * (email + expiry + HMAC of the code). Nothing is stored; the code is valid for 10 minutes.
 * Enabled only when an email provider (Resend) is configured, so forms keep working without it.
 */
const secret = () => process.env.VERIFY_SECRET || process.env.SUPABASE_RPC_SECRET || "";
export const verificationEnabled = () => Boolean(process.env.RESEND_API_KEY && secret());

const sign = (email: string, code: string, exp: number) => createHmac("sha256", secret()).update(`${email.toLowerCase()}|${code}|${exp}`).digest("base64url");

export function createChallenge(email: string) {
  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  const exp = Date.now() + 10 * 60_000;
  return { code, token: `${exp}.${sign(email, code, exp)}` };
}

export function checkChallenge(email: string, code: string | undefined, token: string | undefined) {
  if (!code || !token || !/^\d{6}$/.test(code)) return false;
  const [expStr, mac] = token.split(".");
  const exp = Number(expStr);
  if (!exp || exp < Date.now() || !mac) return false;
  const expected = Buffer.from(sign(email, code, exp));
  const given = Buffer.from(mac);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
