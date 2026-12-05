import OpenAI from "openai";

let client: OpenAI | null = null;

/**
 * Lazy OpenRouter client so Next.js build/collect does not require
 * OPENROUTER_API_KEY / OPENAI_API_KEY at module load time.
 */
export function getOpenRouterClient(): OpenAI {
  const apiKey = process.env.OPENROUTER_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY is not configured");
  }
  if (!client) {
    client = new OpenAI({
      apiKey,
      baseURL: "https://openrouter.ai/api/v1",
    });
  }
  return client;
}
