"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LANGS, langOf, localePath } from "@/lib/i18n";
import { useT } from "./LangProvider";

/** The languages themselves. On its own (`lang-row`) it is the first line of the phone menu. */
export function LangLinks({ id, className = "" }: { id?: string; className?: string }) {
  const t = useT();
  const path = usePathname();
  const base = langOf(path) === "uk" ? path : path.slice(3) || "/";
  return (
    <nav id={id} className={`lang__list ${className}`} aria-label={t("Мова сайту")}>
      {LANGS.map((l) => (
        <a key={l.code} href={localePath(base, l.code)} hrefLang={l.code} lang={l.code} aria-label={l.name} aria-current={l.code === t.lang ? "true" : undefined}>
          <b>{l.short}</b>
          <span>{l.name}</span>
        </a>
      ))}
    </nav>
  );
}

/** Language choice in the header. Desktop: a small list. Tablets: a row of buttons in the top bar of the open menu. */
export default function LangSwitch() {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      ref.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const cur = LANGS.find((l) => l.code === t.lang)!;
  return (
    <div className={`lang${open ? " is-open" : ""}`} ref={ref} onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button type="button" className="lang__btn" aria-expanded={open} aria-controls="lang-list" aria-label={t("Мова сайту: {name}", { name: cur.name })} onClick={() => setOpen((v) => !v)}>
        {cur.short}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <LangLinks id="lang-list" />
    </div>
  );
}
