import { motion } from "framer-motion";
import { GitCompare } from "lucide-react";
import { useState } from "react";
import type { MatchedScheme } from "../types";

type Props = {
  matched: MatchedScheme[];
  compareIndices: number[];
  onCompareIndices: (indices: number[]) => void;
  onOpenCompare: () => void;
};

export default function FloatingCompareBar({
  matched,
  compareIndices,
  onCompareIndices,
  onOpenCompare,
}: Props) {
  const [input, setInput] = useState("");

  const parseAndApply = () => {
    const parts = input
      .split(/[,\s]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => Number.parseInt(s, 10))
      .filter((n) => !Number.isNaN(n));
    const uniq = [...new Set(parts)].slice(0, 2);
    const valid = uniq.filter((n) => matched.some((m) => m.index === n));
    onCompareIndices(valid);
  };

  const thumbs = compareIndices
    .map((idx) => matched.find((m) => m.index === idx))
    .filter((x): x is MatchedScheme => !!x);

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-4px_24px_rgba(0,0,0,0.06)] backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <GitCompare className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900">Compare two schemes</p>
            <p className="truncate text-xs text-slate-500">
              Enter numbers from cards (e.g. <span className="text-slate-700">1, 3</span>)
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && parseAndApply()}
            placeholder="1, 3"
            className="w-32 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
          <button
            type="button"
            onClick={parseAndApply}
            className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
          >
            Compare
          </button>
          <button
            type="button"
            onClick={onOpenCompare}
            disabled={compareIndices.length !== 2}
            className="rounded-full border-2 border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-slate-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Open window
          </button>
        </div>
      </div>
      {thumbs.length > 0 && (
        <div className="mx-auto mt-2 flex max-w-6xl flex-wrap gap-2 border-t border-slate-100 pt-2">
          {thumbs.map((t) => (
            <span
              key={t.scheme.id}
              className="max-w-[200px] truncate rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700"
              title={t.scheme.name}
            >
              #{t.index} · {t.scheme.name}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
