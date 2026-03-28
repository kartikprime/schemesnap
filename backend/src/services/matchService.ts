import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import type { MatchedScheme, Profile, SchemeRecord } from "../types.js";
import { getGrokClient, getModel } from "./grok.js";

type AiRow = { id: string; matchPercent: number; reason: string };

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** Resolves schemes.json next to this file (works for src/ and dist/ and any process.cwd()). */
function schemesPath(): string {
  const fromService = path.join(__dirname, "..", "data", "schemes.json");
  if (fs.existsSync(fromService)) return fromService;
  const cwd = process.cwd();
  const primary = path.join(cwd, "src", "data", "schemes.json");
  if (fs.existsSync(primary)) return primary;
  return path.join(cwd, "dist", "data", "schemes.json");
}

function loadSchemes(): SchemeRecord[] {
  const p = schemesPath();
  return JSON.parse(fs.readFileSync(p, "utf-8")) as SchemeRecord[];
}

export function getAllSchemes(): SchemeRecord[] {
  return loadSchemes();
}

function compactSchemesForPrompt(schemes: SchemeRecord[]): string {
  return schemes
    .map(
      (s) =>
        `- id: ${s.id}\n  name: ${s.name}\n  level: ${s.level}${s.state ? ` (${s.state})` : ""}\n  summary: ${s.summary}\n  eligibility: ${s.eligibility.join("; ")}`
    )
    .join("\n");
}

function fallbackMatch(profile: Profile, schemes: SchemeRecord[]): AiRow[] {
  const occ = profile.occupation.toLowerCase();
  return schemes.map((s) => {
    let score = 40;
    if (s.level === "State" && s.state && profile.state.toLowerCase().includes(s.state.toLowerCase())) score += 35;
    if (s.level === "Central") score += 10;
    if (occ.includes("farm") && (s.id.includes("kisan") || s.category === "Agriculture")) score += 25;
    if ((occ.includes("vendor") || occ.includes("street")) && s.id.includes("svanidhi")) score += 30;
    if (profile.incomeAnnual < 300000 && (s.category === "Health" || s.name.includes("Ayushman"))) score += 15;
    if (profile.age >= 18 && profile.age <= 40 && s.name.includes("Atal Pension")) score += 10;
    score = Math.min(97, Math.max(25, score + Math.floor(Math.random() * 8)));
    return {
      id: s.id,
      matchPercent: score,
      reason: "Heuristic match based on profile keywords (AI unavailable or failed).",
    };
  });
}

export async function matchSchemes(
  profile: Profile,
  schemes: SchemeRecord[]
): Promise<MatchedScheme[]> {
  const client = getGrokClient();
  const model = getModel();
  let rows: AiRow[] = [];

  if (!client) {
    rows = fallbackMatch(profile, schemes);
  } else {
    const prompt = `You are an eligibility assistant for Indian government welfare schemes.

USER PROFILE (JSON):
${JSON.stringify(profile, null, 2)}

SCHEME CATALOG (use ONLY these ids):
${compactSchemesForPrompt(schemes)}

Task: For EACH scheme id in the catalog, estimate eligibility match as a percentage (0-100) and a ONE sentence reason in English referencing concrete profile fields.

Rules:
- Be realistic; central schemes apply nationwide unless clearly irrelevant.
- State schemes: high match only if user's state matches or scheme is broadly relevant.
- Output VALID JSON ONLY, no markdown, no commentary. Shape:
[{"id":"<scheme id>","matchPercent":<number>,"reason":"<string>"}]

Include every scheme id exactly once.`;

    try {
      const completion = await client.chat.completions.create({
        model,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.2,
      });
      const text = completion.choices[0]?.message?.content?.trim() ?? "";
      const jsonStart = text.indexOf("[");
      const jsonEnd = text.lastIndexOf("]");
      if (jsonStart === -1 || jsonEnd === -1) throw new Error("No JSON array in response");
      const parsed = JSON.parse(text.slice(jsonStart, jsonEnd + 1)) as AiRow[];
      rows = parsed.filter(
        (r) =>
          typeof r.id === "string" &&
          typeof r.matchPercent === "number" &&
          typeof r.reason === "string"
      );
    } catch {
      rows = fallbackMatch(profile, schemes);
    }
  }

  const deduped: AiRow[] = [];
  const seenIds = new Set<string>();
  for (const r of rows) {
    if (seenIds.has(r.id)) continue;
    seenIds.add(r.id);
    deduped.push(r);
  }
  rows = deduped;

  const byId = new Map(schemes.map((s) => [s.id, s]));
  const merged: MatchedScheme[] = rows
    .map((r) => {
      const scheme = byId.get(r.id);
      if (!scheme) return null;
      return {
        index: 0,
        scheme,
        matchPercent: Math.min(100, Math.max(0, Math.round(r.matchPercent))),
        reason: r.reason,
      };
    })
    .filter((x): x is MatchedScheme => x !== null);

  const seen = new Set(merged.map((m) => m.scheme.id));
  for (const s of schemes) {
    if (!seen.has(s.id)) {
      const fb = fallbackMatch(profile, [s])[0];
      merged.push({
        index: 0,
        scheme: s,
        matchPercent: fb.matchPercent,
        reason: fb.reason,
      });
    }
  }

  merged.sort((a, b) => b.matchPercent - a.matchPercent);
  merged.forEach((m, i) => {
    m.index = i + 1;
  });
  return merged;
}
