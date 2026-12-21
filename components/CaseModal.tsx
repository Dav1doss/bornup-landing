"use client";

import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { createPortal } from "react-dom";
import { CASES, type CaseData } from "./cases-data";
import { useOpenPopup } from "./Popup";

const Arrow = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
    <path d="M7 17L17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

const Chevron = ({ dir }: { dir: -1 | 1 }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={dir < 0 ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
  </svg>
);

/**
 * Case viewer: a looping slider of the case screenshots with a consultation plate under it.
 * Opens from «Детальніше» or from a click on the case picture (anything with data-case).
 * Arrows, dots, ← → keys and swipe move between slides; after the last slide comes the first.
 */
export default function CaseModal() {
  const [item, setItem] = useState<CaseData | null>(null);
  const [index, setIndex] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const openLead = useOpenPopup();
  const count = item?.shots.length ?? 0;

  const go = useCallback((d: number) => setIndex((i) => (count ? (i + d + count) % count : 0)), [count]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>("[data-case]");
      if (!b) return;
      const c = CASES.find((x) => x.slug === b.dataset.case);
      if (c) {
        setIndex(0);
        setItem(c);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!item) return;
    const opener = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => boxRef.current?.querySelector<HTMLElement>(".cv__nav--next")?.focus({ preventScroll: true }));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setItem(null);
      if (e.key === "ArrowRight") return go(1);
      if (e.key === "ArrowLeft") return go(-1);
      if (e.key !== "Tab") return;
      const f = Array.from(boxRef.current?.querySelectorAll<HTMLElement>("button") ?? []);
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
  }, [item, go]);

  if (!item) return null;

  const onTouchStart = (e: TouchEvent) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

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

        <div className="cv__body">
          <div className="cv__stage" aria-roledescription="слайдер" aria-label={`Скріншоти кейсу ${item.name}`} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            <div className="cv__track" style={{ transform: `translateX(-${index * 100}%)` }}>
              {item.shots.map((s, i) => (
                <div className="cv__slide" key={s.src} aria-hidden={i !== index} aria-label={`${i + 1} з ${count}`}>
                  <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading={i === 0 ? "eager" : "lazy"} decoding="async" />
                </div>
              ))}
            </div>
            <button type="button" className="cv__nav cv__nav--prev" aria-label="Попередній скріншот" onClick={() => go(-1)}>
              <Chevron dir={-1} />
            </button>
            <button type="button" className="cv__nav cv__nav--next" aria-label="Наступний скріншот" onClick={() => go(1)}>
              <Chevron dir={1} />
            </button>
            <div className="cv__dots">
              {item.shots.map((s, i) => (
                <button key={s.src} type="button" className={i === index ? "is-on" : ""} aria-label={`Скріншот ${i + 1}`} aria-current={i === index} onClick={() => setIndex(i)} />
              ))}
            </div>
          </div>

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
