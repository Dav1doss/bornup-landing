"use client";

import { useT } from "@/components/LangProvider";
import { useEffect, useMemo, useRef } from "react";
import { covers } from "./case-covers";
import { screens } from "./case-screens";
import { CASES, type CaseData } from "./cases-data";

/** A case on phones: a white full-screen page (picture strip, request, what was done) with the name and the cross always on top. */
export default function CaseSheet({ item, onClose, onNext, onLead }: { item: CaseData; onClose: () => void; onNext: (c: CaseData) => void; onLead: () => void }) {
  const t = useT();
  const COVERS = useMemo(() => covers(t), [t]);
  const SCREENS = useMemo(() => screens(t), [t]);
  const strip = useRef<HTMLDivElement>(null);
  const next = CASES[(CASES.indexOf(item) + 1) % CASES.length];

  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    el.scrollLeft = 0;
    const cover = el.firstElementChild as HTMLElement;
    const ro = new ResizeObserver(() => {
      el.style.setProperty("--cz-z", String(cover.clientWidth / 720));
      el.style.setProperty("--cs-z", String(cover.clientWidth / 320));
    });
    ro.observe(cover);
    return () => ro.disconnect();
  }, [item]);

  return (
    <>
      <header className="cs-head">
        <span className="cs-ava" style={{ background: item.ava }} aria-hidden="true">{item.initials}</span>
        <div>
          <h2>{item.name.replace("-", "-\u2060") /* no break inside «E-commerce» */}</h2>
          <p>{t(item.about)}</p>
        </div>
        <button type="button" className="cs-x" aria-label={t("Закрити")} onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </header>
      <div className="cs-strip" ref={strip} tabIndex={0} role="group" aria-label={t("Скриншоти")}>
        <div className="cs-shot" aria-hidden="true">{COVERS[item.slug]}</div>
        {SCREENS[item.slug]?.map((s, i) => (
          <div className="cs-shot cs-shot--drawn" key={i} aria-hidden="true">{s}</div>
        ))}
        {!SCREENS[item.slug] && item.shots.slice(1).map((s) => (
          <div className="cs-shot" key={s.src}>
            <img src={s.src} alt={t(s.alt)} width={s.w} height={s.h} decoding="async" />
          </div>
        ))}
      </div>
      <span className="cs-type">{t(item.type)}</span>
      <div className="cs-req">
        <p className="cs-label">{t(item.reqLabel ?? "Запит клієнта")}</p>
        <p>{t(item.req)}</p>
      </div>
      <p className="cs-label cs-label--list">{t("Що зробили")}</p>
      <ol className="cs-list">
        {item.chips.map((c, i) => (
          <li key={c}>
            <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            {t(c)}
          </li>
        ))}
      </ol>
      <button type="button" className="cs-cta" onClick={onLead}>
        {t("Обговорити схожий проєкт")}
        <span aria-hidden="true">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9" /></svg>
        </span>
      </button>
      <button type="button" className="cs-next" onClick={() => onNext(next)}>
        {t.rich("Наступний кейс: <0/>", [next.name])}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </button>
    </>
  );
}
