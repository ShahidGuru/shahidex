import { initBotId } from "botid/client/core";

/**
 * Vercel BotID: invisible bot detection on every form endpoint (no CAPTCHA for real visitors).
 * Only initialised on Vercel deployments — its challenge routes don't exist on other hosts or local builds.
 */
if (process.env.NEXT_PUBLIC_VERCEL_ENV) {
  initBotId({
    protect: [
      { path: "/api/orders", method: "POST" },
      { path: "/api/leads", method: "POST" },
      { path: "/api/newsletter", method: "POST" },
      { path: "/api/verify", method: "POST" },
      { path: "/api/chat", method: "POST" },
    ],
  });
}
