"use client";

import { useEffect, useRef, useState } from "react";
import { CASES, type CaseData } from "./cases-data";
import { useOpenPopup } from "./Popup";

const Arrow = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
    <path d="M7 17L17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

/** «Детальніше» on a case opens this window: the request, what was done and the results. */
export default function CaseModal() {
  const [item, setItem] = useState<CaseData | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const openLead = useOpenPopup();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>("[data-case]");
      if (!b) return;
      const c = CASES.find((x) => x.slug === b.dataset.case);
      if (c) setItem(c);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!item) return;
    const opener = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => boxRef.current?.querySelector<HTMLElement>(".cm-close")?.focus({ preventScroll: true }));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setItem(null);
      if (e.key !== "Tab") return;
      const f = Array.from(boxRef.current?.querySelectorAll<HTMLElement>("button, a[href]") ?? []);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      opener?.focus({ preventScroll: true });
    };
  }, [item]);

  if (!item) return null;

  return (
    <div className="cm" onClick={() => setItem(null)}>
      <div ref={boxRef} className="cm__box" role="dialog" aria-modal="true" aria-labelledby="cm-title" onClick={(e) => e.stopPropagation()}>
        <div className="cm__head" style={{ background: item.grad }}>
          <span className="cm__type">{item.type}</span>
          <h3 id="cm-title" className="cm__title">{item.name}</h3>
          <button type="button" className="cm-close pop-close" aria-label="Закрити" onClick={() => setItem(null)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        <div className="cm__body">
          <p className="cm__label">Запит</p>
          <p className="cm__req">{item.req}</p>
          <p className="cm__label">Що зробили</p>
          <div className="cm__chips">
            {item.chips.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          <p className="cm__label">Результат</p>
          <div className="cm__metrics">
            <div className="cm__big">
              <b>{item.big}</b>
              <span>{item.bigLabel}</span>
            </div>
            <div className="cm__delta">
              <span>{item.label}</span>
              <span className="cm__nums">
                <s>{item.before}</s>
                <svg width="20" height="12" viewBox="0 0 30 16" fill="none" stroke="#121611" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 8h26M22 2l6 6-6 6" /></svg>
                <b>{item.after}</b>
              </span>
            </div>
          </div>
          <button
            type="button"
            className="btn-lime-pill cm__cta"
            onClick={() => {
              setItem(null);
              setTimeout(openLead, 0);
            }}
          >
            <span>Хочу такий результат</span>
            <span className="btn-dot" aria-hidden="true"><Arrow /></span>
          </button>
        </div>
      </div>
    </div>
  );
}
