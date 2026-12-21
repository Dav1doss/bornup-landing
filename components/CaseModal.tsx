"use client";

import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { createPortal } from "react-dom";
import { CASES, type CaseData } from "./cases-data";
import { useOpenPopup } from "./Popup";

/* Lucide icons */
const ArrowL = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
);
const ArrowR = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
);
const ZoomIn = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /><path d="M11 8v6M8 11h6" /></svg>
);
const ZoomOut = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /><path d="M8 11h6" /></svg>
);
const Close = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
);
const ArrowUpRight = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}><path d="M7 17L17 7" /><path d="M8 7h9v9" /></svg>
);

/**
 * Case viewer, after the RediSaaS lightbox: a looping slider of the case screenshots on a blurred
 * backdrop, big round arrows at the screen edges, zoom and close in the top-right corner, dots under
 * the picture and a glass CTA plate at the bottom. Arrows, dots, ←/→, wheel/trackpad and swipe switch slides.
 */
export default function CaseModal() {
  const [item, setItem] = useState<CaseData | null>(null);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const wheelLock = useRef(0);
  const openLead = useOpenPopup();
  const count = item?.shots.length ?? 0;

  const go = useCallback((d: number) => setIndex((i) => (count ? (i + d + count) % count : 0)), [count]);
  const close = useCallback(() => {
    setItem(null);
    setZoom(false);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>("[data-case]");
      if (!b) return;
      const c = CASES.find((x) => x.slug === b.dataset.case);
      if (c) {
        setIndex(0);
        setZoom(false);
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
    requestAnimationFrame(() => boxRef.current?.focus({ preventScroll: true }));
    return () => {
      document.body.style.overflow = prev;
      opener?.focus({ preventScroll: true });
    };
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return zoom ? setZoom(false) : close();
      if (e.key === "ArrowRight") return go(1);
      if (e.key === "ArrowLeft") return go(-1);
      if (e.key !== "Tab") return;
      const f = Array.from(boxRef.current?.querySelectorAll<HTMLElement>("button") ?? []).filter((b) => b.offsetParent);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [item, go, close, zoom]);

  if (!item) return null;

  // Mouse wheel / trackpad: one slide per gesture.
  const onWheel = (e: React.WheelEvent) => {
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(d) < 12) return;
    const now = Date.now();
    if (now - wheelLock.current < 650) return;
    wheelLock.current = now;
    go(d > 0 ? 1 : -1);
  };
  const onTouchStart = (e: TouchEvent) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  // Rendered into <body> so it sits above the fixed header (the cases section has its own stacking context).
  return createPortal(
    <div
      ref={boxRef}
      className={`cv${zoom ? " is-zoom" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={`Кейс ${item.name}: скріншоти`}
      tabIndex={-1}
      onClick={(e) => e.target === e.currentTarget && close()}
      onWheel={onWheel}
    >
      <div className="cv__tools">
        <button type="button" className="cv__tool" aria-label={zoom ? "Зменшити" : "Збільшити"} onClick={() => setZoom((z) => !z)}>
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
        <button type="button" className="cv__tool" aria-label="Закрити" onClick={close}>
          <Close />
        </button>
      </div>

      <button type="button" className="cv__nav cv__nav--prev" aria-label="Попередній скріншот" onClick={() => go(-1)}>
        <ArrowL />
      </button>
      <button type="button" className="cv__nav cv__nav--next" aria-label="Наступний скріншот" onClick={() => go(1)}>
        <ArrowR />
      </button>

      <div className="cv__center" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="cv__stage" aria-roledescription="слайдер" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div className="cv__track" style={{ transform: `translateX(-${index * 100}%)` }}>
            {item.shots.map((s, i) => (
              <div className="cv__slide" key={s.src} aria-hidden={i !== index} aria-label={`${i + 1} з ${count}`}>
                <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading={i === 0 ? "eager" : "lazy"} decoding="async" onClick={() => setZoom((z) => !z)} />
              </div>
            ))}
          </div>
        </div>

        <div className="cv__dots">
          {item.shots.map((s, i) => (
            <button key={s.src} type="button" className={i === index ? "is-on" : ""} aria-label={`Скріншот ${i + 1}`} aria-current={i === index} onClick={() => setIndex(i)} />
          ))}
        </div>

        <div className="cv__cta">
          <div className="cv__cta-copy">
            <p className="cv__cta-title">Сподобався кейс?</p>
            <p className="cv__cta-text">Обговоримо ваш проєкт на&nbsp;безкоштовній консультації</p>
          </div>
          <button
            type="button"
            className="btn-lime-pill cv__cta-btn"
            aria-label="Обговорити проєкт"
            onClick={() => {
              close();
              setTimeout(openLead, 0);
            }}
          >
            <span className="cv__cta-label">Обговорити проєкт</span>
            <span className="btn-dot" aria-hidden="true"><ArrowUpRight /></span>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
