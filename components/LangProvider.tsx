"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { makeT, type Dict, type Lang, type T } from "@/lib/i18n";

const Ctx = createContext<T>(makeT("uk", {}));

/** Translation function for client components. Server components get `t` as a prop. */
export const useT = () => useContext(Ctx);

export default function LangProvider({ lang, dict, children }: { lang: Lang; dict: Dict; children: ReactNode }) {
  const t = useMemo(() => makeT(lang, dict), [lang, dict]);
  return <Ctx.Provider value={t}>{children}</Ctx.Provider>;
}
