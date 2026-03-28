import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import type { Profile } from "../types";

type Props = {
  variant?: "marketing" | "app";
  profile?: Profile | null;
  onNewCheck?: () => void;
};

export default function SiteNav({ variant = "marketing", profile, onNewCheck }: Props) {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const isScan = loc.pathname === "/scan";

  const navLink =
    "text-xs font-semibold tracking-[0.12em] text-slate-600 transition hover:text-slate-900";

  return (
    <motion.header
      initial={{ y: -8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white shadow-sm shadow-blue-600/30">
            S
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            Scheme<span className="text-blue-600">Snap</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {variant === "marketing" ? (
            <>
              <a href="/#about" className={navLink}>
                ABOUT
              </a>
              <Link to="/categories" className={navLink}>
                CATEGORIES
              </Link>
              <a href="/#subscribe" className={`${navLink} inline-flex items-center gap-2`}>
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-purple-600" aria-hidden />
                SUBSCRIBE
              </a>
            </>
          ) : (
            <>
              <Link to="/#about" className={navLink}>
                ABOUT
              </Link>
              <Link to="/categories" className={navLink}>
                CATEGORIES
              </Link>
              <Link to="/#subscribe" className={`${navLink} inline-flex items-center gap-2`}>
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-purple-600" aria-hidden />
                SUBSCRIBE
              </Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {variant === "app" && profile && (
            <span className="hidden max-w-[140px] truncate text-xs text-slate-500 lg:inline">
              {profile.fullName.split(" ")[0]} · {profile.state}
            </span>
          )}
          {variant === "app" && onNewCheck && (
            <button
              type="button"
              onClick={onNewCheck}
              className="hidden rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300 sm:inline-block"
            >
              New check
            </button>
          )}
          {isScan ? (
            <Link
              to="/"
              className="rounded-full border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 sm:px-5 sm:text-sm"
              onClick={() => setOpen(false)}
            >
              Home
            </Link>
          ) : (
            <Link
              to="/scan"
              className="rounded-full bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-md transition hover:bg-slate-800 sm:px-5 sm:text-sm"
              onClick={() => setOpen(false)}
            >
              Start Scan
            </Link>
          )}
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <a href="/#about" className={navLink} onClick={() => setOpen(false)}>
              ABOUT
            </a>
            <Link to="/categories" className={navLink} onClick={() => setOpen(false)}>
              CATEGORIES
            </Link>
            <a href="/#subscribe" className={navLink} onClick={() => setOpen(false)}>
              SUBSCRIBE
            </a>
            {variant === "app" && onNewCheck && (
              <button type="button" className={`${navLink} text-left`} onClick={() => { onNewCheck(); setOpen(false); }}>
                New check
              </button>
            )}
          </div>
        </div>
      )}
    </motion.header>
  );
}
