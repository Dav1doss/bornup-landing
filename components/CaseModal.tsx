"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CASES, type CaseData } from "./cases-data";
import { useOpenPopup } from "./Popup";

const Arrow = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
    <path d="M7 17L17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

/**
 * Case viewer: full-size screenshots of the case that you scroll through, with a consultation plate at the end.
 * Opens from «Детальніше» or from a click on the case picture (anything with data-case).
 */
export default function CaseModal() {
  const [item, setItem] = useState<CaseData | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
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
    scrollRef.current?.scrollTo({ top: 0 });
    requestAnimationFrame(() => scrollRef.current?.focus({ preventScroll: true }));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setItem(null);
      if (e.key !== "Tab") return;
      const f = Array.from(boxRef.current?.querySelectorAll<HTMLElement>("button, a[href], [tabindex='0']") ?? []);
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

  // Rendered into <body> so it sits above the fixed header (the cases section has its own stacking context).
  return createPortal(
    <div className="cv" onClick={() => setItem(null)}>
      <div ref={boxRef} className="cv__box" role="dialog" aria-modal="true" aria-labelledby="cv-title" onClick={(e) => e.stopPropagation()}>
        <div className="cv__bar">
          <span className="cv__logo" style={{ background: item.grad }} aria-hidden="true" />
          <div className="cv__head">
            <h3 id="cv-title">{item.name}</h3>
            <span>{item.about}</span>
          </div>
          <button type="button" className="cv__close" aria-label="Закрити" onClick={() => setItem(null)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>

        <div ref={scrollRef} className="cv__scroll" tabIndex={0} aria-label={`Скріншоти кейсу ${item.name}`}>
          {item.shots.map((s) => (
            <img key={s.src} className="cv__shot" src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" decoding="async" />
          ))}

          <div className="cv__cta">
            <div>
              <p className="cv__cta-title">Хочете так само?</p>
              <p className="cv__cta-text">
                На&nbsp;<b>безкоштовній консультації</b> обговоримо ваш проєкт, а&nbsp;прототип покажемо <b>за&nbsp;24&nbsp;години</b>.
              </p>
            </div>
            <button
              type="button"
              className="btn-lime-pill cv__cta-btn"
              onClick={() => {
                setItem(null);
                setTimeout(openLead, 0);
              }}
            >
              <span>Обговорити проєкт</span>
              <span className="btn-dot" aria-hidden="true"><Arrow /></span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
