import "server-only";
import OpenAI from "openai";

export type ChatTurn = { role: "user" | "assistant"; content: string };

/** Provider adapter interface — add other providers by implementing this. */
export interface AIProvider {
  name: string;
  available(): boolean;
  reply(system: string, turns: ChatTurn[]): Promise<string>;
}

class OpenAIProvider implements AIProvider {
  name = "openai";
  private client: OpenAI | null = null;
  available() {
    return Boolean(process.env.OPENAI_API_KEY);
  }
  async reply(system: string, turns: ChatTurn[]) {
    this.client ??= new OpenAI({ apiKey: process.env.OPENAI_API_KEY, timeout: 20_000, maxRetries: 1 });
    const model = process.env.OPENAI_MODEL || "gpt-5-mini";
    // Reasoning models (gpt-5*, o*) spend output tokens on hidden reasoning first; keep effort minimal for fast chat
    // replies and leave enough budget for the visible answer.
    const reasoning = /^(gpt-5|o\d)/.test(model);
    const res = await this.client.responses.create({
      model,
      instructions: system,
      input: turns.map((t) => ({ role: t.role, content: t.content })),
      max_output_tokens: Number(process.env.OPENAI_MAX_OUTPUT_TOKENS ?? (reasoning ? 2000 : 600)),
      ...(reasoning ? { reasoning: { effort: "minimal" as const }, text: { verbosity: "low" as const } } : {}),
    });
    return (res.output_text ?? "").trim();
  }
}

const providers: Record<string, AIProvider> = { openai: new OpenAIProvider() };

export function getProvider(): AIProvider | null {
  const p = providers[process.env.AI_PROVIDER ?? "openai"];
  return p?.available() ? p : null;
}
