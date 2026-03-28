import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import ChatBot from "../components/ChatBot";
import { CompareModalBody } from "../components/CompareModal";
import FloatingCompareBar from "../components/FloatingCompareBar";
import Header from "../components/Header";
import SchemeCard from "../components/SchemeCard";
import ScrollToTop from "../components/ScrollToTop";
import { useAppState } from "../context/AppState";
export default function Dashboard() {
  const navigate = useNavigate();
  const { profile, matched, clear } = useAppState();
  const [compareIndices, setCompareIndices] = useState<number[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const list = matched ?? [];

  const comparePair = useMemo(() => {
    if (compareIndices.length !== 2) return { a: null, b: null };
    const a = list.find((m) => m.index === compareIndices[0]) ?? null;
    const b = list.find((m) => m.index === compareIndices[1]) ?? null;
    return { a, b };
  }, [compareIndices, list]);

  const toggleCompare = (index: number) => {
    setCompareIndices((prev) => {
      if (prev.includes(index)) return prev.filter((i) => i !== index);
      if (prev.length >= 2) return [prev[0], index];
      return [...prev, index];
    });
  };

  const openCompareIfReady = () => {
    if (compareIndices.length === 2) setCompareOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-36">
      <Header
        profile={profile}
        onNewCheck={() => {
          clear();
          navigate("/scan");
        }}
      />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <section className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Your eligibility dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">
            Schemes are ranked by AI-estimated fit. Numbers (#1, #2, …) help you compare quickly.
          </p>
          {profile && (
            <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Summary label="Location" value={`${profile.district ? `${profile.district}, ` : ""}${profile.state}`} />
              <Summary label="Age" value={`${profile.age}`} />
              <Summary label="Occupation" value={profile.occupation} />
              <Summary label="Income (₹/yr)" value={profile.incomeAnnual.toLocaleString("en-IN")} />
            </dl>
          )}
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-bold text-slate-900">Matched schemes</h2>
          <p className="text-sm text-slate-500">{list.length} programs in this catalog run</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {list.map((item) => (
              <SchemeCard
                key={item.scheme.id}
                item={item}
                selected={compareIndices.includes(item.index)}
                onCompareToggle={toggleCompare}
              />
            ))}
          </div>
        </section>

        <footer className="mt-16 border-t border-slate-200 pt-8 text-center text-xs text-slate-500">
          <p>SchemeSnap · Information verification hub</p>
          <p className="mt-2 text-slate-600">
            <span className="font-semibold text-slate-800">1.</span> Kartik Yadav ·{" "}
            <span className="font-semibold text-slate-800">2.</span> Divyam Kumar ·{" "}
            <span className="font-semibold text-slate-800">3.</span> Hemraj
          </p>
        </footer>
      </main>

      <ScrollToTop />
      <ChatBot profile={profile} />

      <FloatingCompareBar
        matched={list}
        compareIndices={compareIndices}
        onCompareIndices={(indices) => {
          setCompareIndices(indices);
          if (indices.length === 2) setCompareOpen(true);
        }}
        onOpenCompare={openCompareIfReady}
      />

      <AnimatePresence>
        {compareOpen && comparePair.a && comparePair.b && (
          <motion.div
            key={`${comparePair.a.scheme.id}-${comparePair.b.scheme.id}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="compare-modal-title"
            className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <CompareModalBody
              onClose={() => setCompareOpen(false)}
              a={comparePair.a}
              b={comparePair.b}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50 px-3 py-2.5">
      <dt className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{label}</dt>
      <dd className="mt-0.5 text-sm font-semibold text-slate-900">{value}</dd>
    </div>
  );
}
