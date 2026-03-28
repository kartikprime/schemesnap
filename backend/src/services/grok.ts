import OpenAI from "openai";

export function getGrokClient(): OpenAI | null {
  const key = process.env.XAI_API_KEY;
  if (!key?.trim()) return null;
  return new OpenAI({
    apiKey: key,
    baseURL: "https://api.x.ai/v1",
  });
}

export function getModel(): string {
  return process.env.XAI_MODEL ?? "grok-3-mini";
}
