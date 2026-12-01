import "server-only";
import { checkBotId } from "botid/server";

/** True when Vercel BotID classifies the request as a bot. Only enforced on Vercel (local builds have no BotID edge). */
export async function isBotRequest() {
  if (!process.env.VERCEL) return false;
  try {
    const v = await checkBotId();
    return v.isBot;
  } catch {
    return false; // never block real customers because the check itself failed
  }
}
