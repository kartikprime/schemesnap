import { X } from "lucide-react";
import type { MatchedScheme } from "../types";

export type CompareModalBodyProps = {
  onClose: () => void;
  a: MatchedScheme;
  b: MatchedScheme;
};

/** Inner compare UI (no motion wrapper — parent should use `motion.div` + `AnimatePresence`). */
export function CompareModalBody({ onClose, a, b }: CompareModalBodyProps) {
  return (
    <>
      <button
        type="button"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        aria-label="Close"
        onClick={onClose}
      />
      <div className="relative z-10 m-4 max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-blue-900/50 bg-gradient-to-br from-black via-slate-950 to-blue-950 shadow-2xl shadow-blue-900/30">
        <div className="flex items-center justify-between border-b border-blue-900/40 bg-black/40 px-5 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-blue-400/80">Compare</p>
            <h2 id="compare-modal-title" className="text-lg font-semibold text-white">
              Side-by-side analysis
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white"
            aria-label="Close comparison"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="grid max-h-[calc(90vh-5rem)] overflow-auto md:grid-cols-2">
          {[a, b].map((item) => (
            <div
              key={item.scheme.id}
              className="border-b border-blue-900/30 p-5 last:border-b-0 md:border-b-0 md:border-r md:border-blue-900/30 md:last:border-r-0"
            >
              <p className="text-xs text-blue-400">#{item.index}</p>
              <h3 className="mt-1 text-base font-semibold text-white">{item.scheme.name}</h3>
              <p className="mt-3 text-sm text-slate-400">Match</p>
              <p className="text-2xl font-bold text-blue-400">{item.matchPercent}%</p>
              <TableBlock title="Benefits" rows={item.scheme.benefits} />
              <TableBlock title="Eligibility" rows={item.scheme.eligibility} />
              <TableBlock title="Documents" rows={item.scheme.documents} />
              <p className="mt-3 text-xs text-slate-500">{item.reason}</p>
              <a
                href={item.scheme.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
              >
                Open official portal
              </a>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function TableBlock({ title, rows }: { title: string; rows: string[] }) {
  return (
    <div className="mt-4">
      <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{title}</p>
      <ul className="mt-2 space-y-1 text-sm text-slate-300">
        {rows.map((r, i) => (
          <li key={`${title}-${i}-${r.slice(0, 24)}`} className="rounded-md bg-black/30 px-2 py-1">
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}
