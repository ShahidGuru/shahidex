/**
 * Classifies where a visitor came from, with AI assistants called out separately.
 * Uses only the referring host (already stored, host-only for privacy) and utm_source.
 * Many AI visits arrive with no referrer at all — those can't be identified and show as "Direct / unknown".
 */
const AI_SOURCES: [RegExp, string][] = [
  [/(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$|^chatgpt\.com$/i, "ChatGPT"],
  [/(^|\.)perplexity\.ai$/i, "Perplexity"],
  [/(^|\.)copilot\.microsoft\.com$/i, "Microsoft Copilot"],
  [/(^|\.)gemini\.google\.com$/i, "Google Gemini"],
  [/(^|\.)claude\.ai$/i, "Claude"],
];

const SEARCH_SOURCES: [RegExp, string][] = [
  [/(^|\.)google\.[a-z.]+$/i, "Google Search"],
  [/(^|\.)bing\.com$/i, "Bing"],
  [/(^|\.)duckduckgo\.com$/i, "DuckDuckGo"],
];

export type TrafficSource = { label: string; isAI: boolean };

export function classifySource(referrer?: string | null, utmSource?: string | null): TrafficSource {
  const candidates = [utmSource, referrer].filter(Boolean).map((s) => String(s).trim().toLowerCase().replace(/^https?:\/\//, "").split("/")[0]);
  for (const c of candidates) {
    for (const [re, label] of AI_SOURCES) if (re.test(c)) return { label, isAI: true };
  }
  for (const c of candidates) {
    for (const [re, label] of SEARCH_SOURCES) if (re.test(c)) return { label, isAI: false };
  }
  if (utmSource) return { label: `utm: ${utmSource}`, isAI: false };
  if (referrer) return { label: referrer, isAI: false };
  return { label: "Direct / unknown", isAI: false };
}

export const sourceLabel = (referrer?: string | null, utmSource?: string | null) => {
  const s = classifySource(referrer, utmSource);
  return s.isAI ? `${s.label} (AI assistant)` : s.label;
};
