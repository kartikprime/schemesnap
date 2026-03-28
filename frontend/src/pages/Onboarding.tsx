import { motion } from "framer-motion";
import { ChevronRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { matchProfile } from "../api";
import Header from "../components/Header";
import { useAppState } from "../context/AppState";
import { INDIAN_STATES } from "../data/states";
import type { ReactNode } from "react";
import type { Profile } from "../types";

const STEPS = ["About you", "Location", "Work & income"];

export default function Onboarding() {
  const navigate = useNavigate();
  const { setResults } = useAppState();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const [form, setForm] = useState<Profile>({
    fullName: "",
    age: 25,
    state: INDIAN_STATES[0],
    district: "",
    occupation: "",
    incomeAnnual: 300000,
    gender: "",
    category: "General",
    familyMembers: 4,
  });

  const canAdvanceFromStep = (s: number): boolean => {
    if (s === 0) {
      return form.fullName.trim().length > 0 && form.age >= 1 && form.age <= 120;
    }
    if (s === 1) return form.state.trim().length > 0;
    return form.occupation.trim().length > 0 && form.incomeAnnual >= 0 && form.familyMembers >= 1;
  };

  const next = () => {
    if (!canAdvanceFromStep(step)) return;
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };
  const back = () => setStep((s) => Math.max(0, s - 1));

  const submit = async () => {
    setLoading(true);
    setErr(null);
    try {
      const payload: typeof form = {
        ...form,
        fullName: form.fullName.trim(),
        state: form.state.trim(),
        district: form.district.trim(),
        occupation: form.occupation.trim(),
        gender: form.gender.trim(),
        category: form.category.trim(),
      };
      const { profile, schemes } = await matchProfile(payload);
      setResults(profile, schemes);
      navigate("/dashboard");
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Could not run eligibility check");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">Eligibility check</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Build your profile</h1>
          <p className="mt-2 text-slate-600">
            We match you to curated Central & State schemes — powered by Grok on the server.
          </p>
        </motion.div>

        <div className="mt-8 flex gap-2">
          {STEPS.map((label, i) => (
            <div key={label} className="flex flex-1 flex-col gap-2">
              <div
                className={`h-1.5 rounded-full ${i <= step ? "bg-blue-600" : "bg-slate-200"}`}
              />
              <span className={`text-xs font-medium ${i === step ? "text-slate-900" : "text-slate-500"}`}>{label}</span>
            </div>
          ))}
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          className="mt-10 rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm sm:p-8"
        >
          {step === 0 && (
            <div className="space-y-4">
              <Field label="Full name">
                <input
                  className="input-field"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="As per ID proof"
                />
              </Field>
              <Field label="Age">
                <input
                  type="number"
                  min={1}
                  max={120}
                  className="input-field"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
                />
              </Field>
              <Field label="Gender">
                <select
                  className="input-field"
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}
                >
                  <option value="">Prefer not to say</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </select>
              </Field>
              <Field label="Category">
                <select
                  className="input-field"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  <option>General</option>
                  <option>SC</option>
                  <option>ST</option>
                  <option>OBC</option>
                  <option>EWS</option>
                </select>
              </Field>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <Field label="State / UT">
                <select
                  className="input-field"
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                >
                  {INDIAN_STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="District">
                <input
                  className="input-field"
                  value={form.district}
                  onChange={(e) => setForm({ ...form, district: e.target.value })}
                  placeholder="Your district"
                />
              </Field>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <Field label="Occupation">
                <input
                  className="input-field"
                  value={form.occupation}
                  onChange={(e) => setForm({ ...form, occupation: e.target.value })}
                  placeholder="e.g. farmer, street vendor, private job"
                />
              </Field>
              <Field label="Annual household income (₹)">
                <input
                  type="number"
                  min={0}
                  className="input-field"
                  value={form.incomeAnnual}
                  onChange={(e) => setForm({ ...form, incomeAnnual: Number(e.target.value) })}
                />
              </Field>
              <Field label="Family members">
                <input
                  type="number"
                  min={1}
                  className="input-field"
                  value={form.familyMembers}
                  onChange={(e) => setForm({ ...form, familyMembers: Number(e.target.value) })}
                />
              </Field>
            </div>
          )}

          {err && <p className="mt-4 text-sm text-red-600">{err}</p>}

          <div className="mt-8 flex justify-between gap-3">
            <button
              type="button"
              onClick={back}
              disabled={step === 0 || loading}
              className="rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              Back
            </button>
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={next}
                disabled={!canAdvanceFromStep(step)}
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Continue
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={submit}
                disabled={loading || !canAdvanceFromStep(0) || !canAdvanceFromStep(1) || !canAdvanceFromStep(2)}
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                Run eligibility check
              </button>
            )}
          </div>
        </motion.div>

        <p className="mt-10 text-center text-xs text-slate-500">
          Data sources are aligned with official portals; always verify on MyScheme / department sites before
          applying.
        </p>
      </main>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}
