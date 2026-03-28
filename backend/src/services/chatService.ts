import type { Profile } from "../types.js";
import { getGrokClient, getModel } from "./grok.js";

export async function chatReply(
  messages: { role: "user" | "assistant" | "system"; content: string }[],
  profile?: Profile
): Promise<string> {
  const client = getGrokClient();
  if (!client) {
    return "Set XAI_API_KEY in your .env file to enable SchemeSnap AI chat.";
  }
  const model = getModel();
  const system = `You are SchemeSnap AI, a helpful assistant for Indian government welfare schemes.
Be accurate, concise, and remind users to verify details on official portals (myscheme.gov.in, india.gov.in, scheme-specific sites).
${profile ? `User profile (for personalization):\n${JSON.stringify(profile, null, 2)}` : ""}`;

  const completion = await client.chat.completions.create({
    model,
    messages: [{ role: "system", content: system }, ...messages],
    temperature: 0.4,
  });
  return completion.choices[0]?.message?.content?.trim() ?? "Sorry, I could not generate a reply.";
}
