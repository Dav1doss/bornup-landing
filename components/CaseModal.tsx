"use client";

import { useT } from "@/components/LangProvider";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { createPortal } from "react-dom";
import CaseSheet from "./CaseSheet";
import { CASES, type CaseData } from "./cases-data";
import { useOpenPopup } from "./Popup";

/* Lucide icons */
const ArrowL = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
);
const ArrowR = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
);
const Close = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
);
const ArrowUpRight = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}><path d="M7 17L17 7" /><path d="M8 7h9v9" /></svg>
);

/**
 * Case viewer, after the RediSaaS lightbox: a looping slider of the case screenshots on a blurred
 * backdrop, big round glass arrows at the screen edges, close in the top-right corner and a white CTA
 * plate with a black button at the bottom. Arrows, ←/→, wheel/trackpad and swipe switch slides.
 * Phones get a page about the case instead (CaseSheet).
 */
export default function CaseModal() {
  const t = useT();
  const [item, setItem] = useState<CaseData | null>(null);
  const [index, setIndex] = useState(0);
  const [phone, setPhone] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const wheelLock = useRef(0);
  const openLead = useOpenPopup();
  const count = item?.shots.length ?? 0;

  // Hidden slides wait on the side the carousel is moving towards, so the one that comes into view
  // slides in from the edge instead of crossing the screen. On a change of direction they are moved
  // (invisibly) first, and the step happens a frame later.
  const [dir, setDir] = useState(1);
  const dirRef = useRef(1);
  const go = useCallback(
    (d: number) => {
      if (!count) return;
      const step = () => setIndex((i) => (i + d + count) % count);
      if (Math.sign(d) !== dirRef.current) {
        dirRef.current = Math.sign(d);
        setDir(Math.sign(d));
        requestAnimationFrame(() => requestAnimationFrame(step));
      } else step();
    },
    [count],
  );
  const close = useCallback(() => setItem(null), []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>("[data-case]");
      if (!b) return;
      const c = CASES.find((x) => x.slug === b.dataset.case);
      if (c) {
        setIndex(0);
        setDir(1);
        dirRef.current = 1;
        setItem(c);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const mq = matchMedia("(max-width: 767px)");
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const isOpen = item !== null;
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("case-modal", { detail: isOpen })); // the phone stories wait meanwhile
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => boxRef.current?.focus({ preventScroll: true }));
    return () => {
      document.body.style.overflow = prev;
      opener?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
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
  }, [item, go, close]);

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

  const lead = () => {
    close();
    setTimeout(openLead, 0);
  };

  if (phone)
    return createPortal(
      <div ref={boxRef} className="cs" role="dialog" aria-modal="true" aria-label={t("Кейс {name}", { name: item.name })} tabIndex={-1}>
        <CaseSheet
          item={item}
          onClose={close}
          onLead={lead}
          onNext={(c) => {
            setItem(c);
            boxRef.current?.scrollTo(0, 0);
          }}
        />
      </div>,
      document.body,
    );

  // Rendered into <body> so it sits above the fixed header (the cases section has its own stacking context).
  return createPortal(
    <div
      ref={boxRef}
      className="cv"
      role="dialog"
      aria-modal="true"
      aria-label={t("Кейс {name}: скріншоти", { name: item.name })}
      tabIndex={-1}
      onClick={(e) => e.target === e.currentTarget && close()}
      onWheel={onWheel}
    >
      <div className="cv__tools">
        <button type="button" className="cv__tool" aria-label={t("Закрити")} onClick={close}>
          <Close />
        </button>
      </div>

      <button type="button" className="cv__nav cv__nav--prev" aria-label={t("Попередній скріншот")} onClick={() => go(-1)}>
        <ArrowL />
      </button>
      <button type="button" className="cv__nav cv__nav--next" aria-label={t("Наступний скріншот")} onClick={() => go(1)}>
        <ArrowR />
      </button>

      <div className="cv__center" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="cv__stage" aria-roledescription={t("карусель")} onClick={(e) => e.target === e.currentTarget && close()} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          {item.shots.map((s, i) => {
            let d = (i - index + count) % count;
            if (d > count / 2 || (d === count / 2 && dir < 0)) d -= count;
            const pos = Math.abs(d) > 1 ? 2 * Math.sign(d) : d;
            return (
              <div
                className={`cv__slide${d === 0 ? " is-on" : ""}${Math.abs(d) > 1 ? " is-hidden" : ""}`}
                key={s.src}
                style={{ "--pos": pos } as React.CSSProperties}
                aria-hidden={d !== 0}
                aria-label={t("{n} з {total}", { n: i + 1, total: count })}
                onClick={d === 0 ? undefined : () => go(d)}
              >
                <img src={s.src} alt={t(s.alt)} width={s.w} height={s.h} loading={Math.abs(d) <= 1 ? "eager" : "lazy"} decoding="async" draggable={false} />
              </div>
            );
          })}
        </div>

        <div className="cv__cta">
          <div className="cv__cta-copy">
            <p className="cv__cta-title">{t("Сподобався кейс?")}</p>
            <p className="cv__cta-text">{t("Обговоримо ваш проєкт на\u00a0безкоштовній консультації")}</p>
          </div>
          <button
            type="button"
            className="btn-lime-pill cv__cta-btn"
            aria-label={t("Обговорити проєкт")}
            onClick={lead}
          >
            <span className="cv__cta-label">{t("Обговорити проєкт")}</span>
            <span className="btn-dot" aria-hidden="true"><ArrowUpRight /></span>
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
