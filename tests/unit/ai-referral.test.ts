import { describe, expect, it } from "vitest";
import { classifySource, sourceLabel } from "@/lib/ai-referral";

describe("AI referral classification", () => {
  it("detects AI assistants from referrer host or utm_source", () => {
    expect(classifySource("chatgpt.com")).toEqual({ label: "ChatGPT", isAI: true });
    expect(classifySource(undefined, "chatgpt.com")).toEqual({ label: "ChatGPT", isAI: true });
    expect(classifySource("www.perplexity.ai")).toEqual({ label: "Perplexity", isAI: true });
    expect(classifySource("copilot.microsoft.com")).toEqual({ label: "Microsoft Copilot", isAI: true });
    expect(classifySource("gemini.google.com")).toEqual({ label: "Google Gemini", isAI: true });
  });
  it("keeps search engines separate from AI assistants", () => {
    expect(classifySource("www.google.com")).toEqual({ label: "Google Search", isAI: false });
    expect(classifySource("www.google.co.uk")).toEqual({ label: "Google Search", isAI: false });
    expect(classifySource("www.bing.com")).toEqual({ label: "Bing", isAI: false });
  });
  it("falls back sensibly", () => {
    expect(classifySource()).toEqual({ label: "Direct / unknown", isAI: false });
    expect(classifySource("example.org")).toEqual({ label: "example.org", isAI: false });
    expect(sourceLabel("chatgpt.com")).toBe("ChatGPT (AI assistant)");
  });
});
