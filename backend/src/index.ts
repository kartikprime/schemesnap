import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import cors from "cors";
import express from "express";
import type { Profile, SchemeRecord } from "./types.js";
import { getAllSchemes, matchSchemes } from "./services/matchService.js";
import { chatReply } from "./services/chatService.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "../.env") });
dotenv.config({ path: path.join(__dirname, "../../.env") });

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors({ origin: true }));
app.use(express.json({ limit: "1mb" }));

const schemes: SchemeRecord[] = getAllSchemes();

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, schemes: schemes.length });
});

function normalizeProfile(body: Partial<Profile>): Profile | null {
  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const state = typeof body.state === "string" ? body.state.trim() : "";
  const occupation = typeof body.occupation === "string" ? body.occupation.trim() : "";
  const district = typeof body.district === "string" ? body.district.trim() : "";
  const gender = typeof body.gender === "string" ? body.gender.trim() : "";
  const category = typeof body.category === "string" ? body.category.trim() : "General";

  if (!fullName || !state || !occupation) return null;
  if (typeof body.age !== "number" || !Number.isFinite(body.age)) return null;
  if (typeof body.incomeAnnual !== "number" || !Number.isFinite(body.incomeAnnual)) return null;

  const age = Math.round(body.age);
  const incomeAnnual = Math.max(0, body.incomeAnnual);
  const familyMembers =
    typeof body.familyMembers === "number" && Number.isFinite(body.familyMembers)
      ? Math.max(1, Math.round(body.familyMembers))
      : 1;

  if (age < 1 || age > 120) return null;

  return {
    fullName,
    age,
    state,
    district,
    occupation,
    incomeAnnual,
    gender,
    category: category || "General",
    familyMembers,
  };
}

app.post("/api/match", async (req, res) => {
  try {
    const body = req.body as Partial<Profile>;
    const profile = normalizeProfile(body);
    if (!profile) {
      res.status(400).json({
        error:
          "Invalid profile: need fullName, age (1–120), state, occupation, incomeAnnual (≥0). Use valid numbers.",
      });
      return;
    }
    const matched = await matchSchemes(profile, schemes);
    res.json({ profile, schemes: matched });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Match failed";
    res.status(500).json({ error: msg });
  }
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages, profile: rawProfile } = req.body as {
      messages?: { role: string; content: string }[];
      profile?: Partial<Profile>;
    };
    if (!messages?.length) {
      res.status(400).json({ error: "messages required" });
      return;
    }
    const safe = messages
      .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content.slice(0, 12000),
      }))
      .slice(-40);
    const normalizedProfile = rawProfile ? normalizeProfile(rawProfile) : undefined;
    const reply = await chatReply(safe, normalizedProfile ?? undefined);
    res.json({ reply });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Chat failed";
    res.status(500).json({ error: msg });
  }
});

app.listen(PORT, () => {
  console.log(`SchemeSnap API http://localhost:${PORT}`);
});
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

app.get("/api", (req, res) => {
  res.json({ message: "API is working 🚀" });
});