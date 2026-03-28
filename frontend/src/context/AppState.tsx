import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { MatchedScheme, Profile } from "../types";

const STORAGE_KEY = "schemesnap_v1";

type AppStateValue = {
  profile: Profile | null;
  matched: MatchedScheme[] | null;
  setResults: (profile: Profile, schemes: MatchedScheme[]) => void;
  clear: () => void;
};

const AppStateContext = createContext<AppStateValue | null>(null);

function loadPersisted(): { profile: Profile | null; matched: MatchedScheme[] | null } {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return { profile: null, matched: null };
    const p = JSON.parse(raw) as { profile?: Profile; matched?: MatchedScheme[] };
    return { profile: p.profile ?? null, matched: p.matched ?? null };
  } catch {
    return { profile: null, matched: null };
  }
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [{ profile, matched }, setState] = useState(loadPersisted);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ profile, matched }));
  }, [profile, matched]);

  const setResults = useCallback((p: Profile, schemes: MatchedScheme[]) => {
    setState({ profile: p, matched: schemes });
  }, []);

  const clear = useCallback(() => {
    setState({ profile: null, matched: null });
    sessionStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({ profile, matched, setResults, clear }),
    [profile, matched, setResults, clear]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState outside provider");
  return ctx;
}
