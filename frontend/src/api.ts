import type { MatchedScheme, Profile } from "./types";
import { apiUrl } from "./lib/apiBase";

async function parseJson(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) return {};
  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new Error("Server returned non-JSON. Is the API running?");
  }
}

export async function matchProfile(profile: Profile): Promise<{
  profile: Profile;
  schemes: MatchedScheme[];
}> {
  let res: Response;
  try {
    res = await fetch(apiUrl("/api/match"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    });
  } catch {
    throw new Error(
      "Network error — run the API locally (npm run dev) or set VITE_API_URL on Vercel to your deployed API."
    );
  }
  const data = (await parseJson(res)) as { error?: string; schemes?: MatchedScheme[]; profile?: Profile };
  if (!res.ok) throw new Error(data.error ?? "Match request failed");
  if (!data.profile || !data.schemes) throw new Error("Invalid match response from server.");
  return { profile: data.profile, schemes: data.schemes };
}

export async function chatMessage(
  messages: { role: "user" | "assistant"; content: string }[],
  profile?: Profile | null
): Promise<string> {
  let res: Response;
  try {
    res = await fetch(apiUrl("/api/chat"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages, profile: profile ?? undefined }),
    });
  } catch {
    throw new Error("Network error — check that the API is running.");
  }
  const data = (await parseJson(res)) as { error?: string; reply?: string };
  if (!res.ok) throw new Error(data.error ?? "Chat failed");
  return data.reply ?? "";
}
