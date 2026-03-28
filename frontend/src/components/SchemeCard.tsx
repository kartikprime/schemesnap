import { motion } from "framer-motion";
import { BadgeCheck, ExternalLink, Scale } from "lucide-react";
import type { MatchedScheme } from "../types";

type Props = {
  item: MatchedScheme;
  onCompareToggle: (index: number) => void;
  selected: boolean;
};

export default function SchemeCard({ item, onCompareToggle, selected }: Props) {
  const { scheme, matchPercent, reason, index } = item;
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="group flex flex-col rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm transition hover:shadow-md"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">#{index}</p>
          <h3 className="mt-1 text-lg font-bold text-slate-900">{scheme.name}</h3>
          <p className="mt-1 text-xs text-slate-500">
            {scheme.level}
            {scheme.state ? ` · ${scheme.state}` : ""} · {scheme.category}
          </p>
        </div>
        <div className="shrink-0 rounded-2xl bg-blue-50 px-3 py-2 text-center ring-1 ring-blue-100">
          <p className="text-[10px] font-semibold uppercase text-slate-500">Match</p>
          <p className="text-xl font-bold text-blue-600">{matchPercent}%</p>
        </div>
      </div>
      <p className="text-sm leading-relaxed text-slate-600">{scheme.summary}</p>
      <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">{reason}</p>
      <div className="mt-4">
        <p className="text-xs font-semibold text-slate-500">Benefits</p>
        <ul className="mt-1 list-inside list-disc text-sm text-slate-700">
          {scheme.benefits.slice(0, 3).map((b, i) => (
            <li key={`${scheme.id}-b-${i}`}>{b}</li>
          ))}
        </ul>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        {scheme.verifiedSources.slice(0, 2).map((s) => (
          <span
            key={s}
            className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700 ring-1 ring-emerald-100"
          >
            <BadgeCheck className="h-3 w-3" />
            Verified · {s}
          </span>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <a
          href={scheme.applyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
        >
          Apply now
          <ExternalLink className="h-4 w-4" />
        </a>
        <button
          type="button"
          onClick={() => onCompareToggle(index)}
          className={`inline-flex items-center justify-center gap-2 rounded-full border-2 px-4 py-2.5 text-sm font-semibold transition ${
            selected
              ? "border-blue-600 bg-blue-50 text-blue-700"
              : "border-slate-200 text-slate-700 hover:border-blue-200"
          }`}
        >
          <Scale className="h-4 w-4" />
          {selected ? "In compare" : "Compare"}
        </button>
      </div>
    </motion.article>
  );
}
