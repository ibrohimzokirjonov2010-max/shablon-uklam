import Anthropic from "@anthropic-ai/sdk";

/**
 * One place where Sayt Studio talks to Claude. Server only.
 * The key is read from the ANTHROPIC_API_KEY environment variable and never leaves the server.
 * Model: STUDIO_AI_MODEL, else Claude Opus 5.6. Refused requests fall back on the server ("fallbacks: default").
 */

export const aiReady = () => Boolean(process.env.ANTHROPIC_API_KEY);
const MODEL = () => process.env.STUDIO_AI_MODEL || "claude-opus-5-6";

export class AiError extends Error {
  constructor(public code: "off" | "refused" | "shape" | "limit" | "auth" | "failed", message?: string) {
    super(message ?? code);
  }
}

let client: Anthropic | null = null;
const api = () => (client ??= new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY, timeout: 60_000, maxRetries: 1 }));

type Block = Anthropic.Beta.Messages.BetaContentBlockParam;

/** Asks for one JSON object that matches the schema. Throws AiError when there is no usable answer. */
export async function askJson<T>({ system, content, schema, maxTokens = 4000, effort = "low", tag }: { system: string; content: string | Block[]; schema: Record<string, unknown>; maxTokens?: number; effort?: "low" | "medium" | "high"; tag: string }): Promise<T> {
  if (!aiReady()) throw new AiError("off");
  try {
    const response = await api().beta.messages.create({
      model: MODEL(),
      max_tokens: maxTokens,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort, format: { type: "json_schema", schema } },
      system,
      messages: [{ role: "user", content }],
    });
    console.info(`studio-ai ${tag}:`, response.model, response.stop_reason, response.usage.input_tokens, response.usage.output_tokens);
    if (response.stop_reason === "refusal") throw new AiError("refused");
    if (response.stop_reason !== "end_turn") throw new AiError("shape", String(response.stop_reason));
    const text = response.content.find((block) => block.type === "text")?.text ?? "";
    try {
      return JSON.parse(text) as T;
    } catch {
      throw new AiError("shape", "json");
    }
  } catch (error) {
    if (error instanceof AiError) throw error;
    if (error instanceof Anthropic.AuthenticationError) { console.error("studio-ai: API kalit noto'g'ri"); throw new AiError("auth"); }
    if (error instanceof Anthropic.RateLimitError) { console.error("studio-ai: limit tugadi"); throw new AiError("limit"); }
    if (error instanceof Anthropic.APIError) { console.error("studio-ai:", error.status, error.message); throw new AiError("failed"); }
    console.error("studio-ai: javob kelmadi", error);
    throw new AiError("failed");
  }
}

/** Client text goes into the prompt as data, with tag characters removed so it cannot close the wrapper. */
export const asData = (value: unknown) => JSON.stringify(value).replace(/[<>]/g, " ");
