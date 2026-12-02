"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

/**
 * `ready` flips to true once the preloader curtain has lifted.
 * Hero animations wait for it, so the intro plays when the user can actually see it.
 */
type ReadyCtx = { ready: boolean; setReady: (v: boolean) => void };

const Ctx = createContext<ReadyCtx>({ ready: false, setReady: () => {} });

export function ReadyProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const value = useMemo(() => ({ ready, setReady }), [ready]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useReady = () => useContext(Ctx);
