"use client";

import { useRef, useState, type ReactNode } from "react";

type Stage = { title: ReactNode; text: ReactNode; result: ReactNode; chip: ReactNode; light?: boolean; art: ReactNode };

const STAGES: Stage[] = [
  {
    title: <>Бриф</>,
    text: <><b>20 хвилин консультації</b>&nbsp;— розбираємо бізнес і&nbsp;цілі, фіксуємо все в&nbsp;брифі.</>,
    result: <>бриф і&nbsp;карта сторінок</>,
    chip: <>20 хвилин</>,
    art: <><div style={{ position: "absolute", left: "60px", right: "60px", top: "18px", bottom: "-10px", borderRadius: "12px", border: "1px solid #e4dfd5", padding: "16px", background: "#fff" }}><div style={{ width: "55%", height: "9px", borderRadius: "5px", background: "#121611" }} /><div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "14px" }}><i style={{ width: "12px", height: "12px", borderRadius: "4px", background: "#D2F53F" }} /><i style={{ width: "90px", height: "6px", borderRadius: "3px", background: "#e4dfd5" }} /></div><div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "9px" }}><i style={{ width: "12px", height: "12px", borderRadius: "4px", background: "#D2F53F" }} /><i style={{ width: "66px", height: "6px", borderRadius: "3px", background: "#e4dfd5" }} /></div></div></>,
  },
  {
    title: <>Інтерактивний прототип</>,
    text: <><b>Прототип за&nbsp;24 години</b>&nbsp;— тестуєте продукт ще&nbsp;до&nbsp;розробки.</>,
    result: <>клікабельний прототип</>,
    chip: <>За 24 години</>,
    art: <><div style={{ position: "absolute", left: "16px", top: "16px", right: "70px", bottom: "-10px", borderRadius: "12px", background: "#fff", border: "1px solid #e4dfd5", padding: "12px" }}><div style={{ display: "flex", gap: "5px" }}><i style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e7b8a8" }} /><i style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#ead9a0" }} /><i style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#c9dcb0" }} /></div><div style={{ marginTop: "12px", width: "70%", height: "9px", borderRadius: "5px", background: "#121611" }} /><div style={{ marginTop: "8px", width: "85%", height: "6px", borderRadius: "3px", background: "#e4dfd5" }} /></div><div style={{ position: "absolute", right: "14px", top: "20px", width: "74px", height: "120px", borderRadius: "14px", background: "#121611", padding: "6px" }}><div style={{ height: "100%", borderRadius: "9px", background: "#D2F53F" }} /></div></>,
  },
  {
    title: <>Дизайн</>,
    text: <><b>Фінальні макети</b> у&nbsp;стилі бренду та&nbsp;дизайн-система для росту.</>,
    result: <>макети й&nbsp;дизайн-система</>,
    chip: <>Дизайн-система</>,
    art: <><div style={{ position: "absolute", left: "20px", top: "22px", display: "flex", gap: "8px" }}><i style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#121611" }} /><i style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#D2F53F" }} /><i style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#e6e8df" }} /></div><div style={{ position: "absolute", right: "20px", top: "12px", fontSize: "52px", lineHeight: "64px", fontWeight: "800", letterSpacing: "-0.04em", color: "#121611" }}>Аа</div><div style={{ position: "absolute", right: "20px", bottom: "18px", width: "84px", height: "18px", borderRadius: "9px", background: "#e4dfd5" }} /></>,
  },
  {
    title: <>Розробка та&nbsp;інтеграція</>,
    text: <><b>Код без втрат дизайну</b>&nbsp;— одна команда. Підключаємо форми й&nbsp;сервіси.</>,
    result: <>робоча версія онлайн</>,
    chip: <>Форми й&nbsp;сервіси</>,
    light: true,
    art: <><div style={{ position: "absolute", left: "16px", right: "16px", top: "16px", bottom: "-10px", borderRadius: "12px", background: "#121611", padding: "16px", display: "flex", flexDirection: "column", gap: "9px" }}><i style={{ width: "40%", height: "6px", borderRadius: "3px", background: "#D2F53F" }} /><i style={{ width: "62%", height: "6px", marginLeft: "16px", borderRadius: "3px", background: "#6b6f66" }} /><i style={{ width: "48%", height: "6px", marginLeft: "32px", borderRadius: "3px", background: "#ffffff" }} /><i style={{ width: "30%", height: "6px", marginLeft: "16px", borderRadius: "3px", background: "#6b6f66" }} /></div></>,
  },
  {
    title: <>Тестування і&nbsp;запуск</>,
    text: <><b>Перевіряємо кожен екран</b> на&nbsp;всіх пристроях і&nbsp;запускаємо продукт.</>,
    result: <>готово до&nbsp;запуску</>,
    chip: <>Усі пристрої</>,
    art: <><div style={{ position: "absolute", left: "20px", top: "18px", width: "150px", height: "92px", borderRadius: "10px", border: "5px solid #121611", background: "#e6e8df" }} /><div style={{ position: "absolute", right: "64px", top: "36px", width: "62px", height: "88px", borderRadius: "10px", border: "5px solid #121611", background: "#fff" }} /><div style={{ position: "absolute", right: "20px", top: "54px", width: "42px", height: "78px", borderRadius: "10px", border: "4px solid #121611", background: "#D2F53F" }} /></>,
  },
];
const LAST = STAGES.length - 1;

/** «Етапи» on phones: a swipe slider of light cards with arrows and dots below. */
export default function MobileStages() {
  const track = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);

  // The scroll range is split evenly, so the last card can become active even where several cards fit on the screen.
  const range = () => (track.current ? track.current.scrollWidth - track.current.clientWidth : 0);
  const onScroll = () => {
    const r = range();
    if (r > 0) setCur(Math.max(0, Math.min(LAST, Math.round((track.current!.scrollLeft / r) * LAST))));
  };
  const go = (d: number) => {
    const i = Math.max(0, Math.min(LAST, cur + d));
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current?.scrollTo({ left: (range() * i) / LAST, behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <div className="stg">
      <div className="stg-track" ref={track} onScroll={onScroll} tabIndex={0} role="group" aria-label="Етапи роботи">
        {STAGES.map((s, i) => (
          <article key={i} className={`stg-card${i === cur ? " is-on" : ""}`}>
            <p className="stg-num">Етап {i + 1} з&nbsp;{STAGES.length}</p>
            <div className="stg-pic" aria-hidden="true">
              {s.art}
              <div className={`stg-chip${s.light ? " is-light" : ""}`}>
                <span>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                </span>
                {s.chip}
              </div>
            </div>
            <h3>{s.title}</h3>
            <p className="stg-text">{s.text}</p>
            <p className="stg-res"><span>Результат: <b>{s.result}</b></span></p>
          </article>
        ))}
      </div>
      <div className="stg-nav">
        <button type="button" aria-label="Попередній етап" disabled={cur === 0} onClick={() => go(-1)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <div className="stg-dots" aria-hidden="true">
          {STAGES.map((_, i) => (
            <span key={i} className={i === cur ? "is-on" : undefined} />
          ))}
        </div>
        <button type="button" aria-label="Наступний етап" disabled={cur === LAST} onClick={() => go(1)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
        </button>
      </div>
    </div>
  );
}
