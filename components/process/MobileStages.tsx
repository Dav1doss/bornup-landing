"use client";

import { useT } from "@/components/LangProvider";
import type { T } from "@/lib/i18n";
import { useMemo, useRef, useState, type ReactNode } from "react";

type Stage = { title: ReactNode; text: ReactNode; result: ReactNode; chip: ReactNode; light?: boolean; art: ReactNode };

const stages = (t: T): Stage[] => [
  {
    title: <>{t("Бриф")}</>,
    text: <>{t.rich("<0>20 хвилин консультації</0>\u00a0— розбираємо бізнес і\u00a0цілі, фіксуємо все в\u00a0брифі.", [<b />])}</>,
    result: <>{t("бриф і\u00a0карта сторінок")}</>,
    chip: <>{t("20 хвилин")}</>,
    art: <><div style={{ position: "absolute", left: "60px", right: "60px", top: "18px", bottom: "-10px", borderRadius: "12px", border: "1px solid #e4dfd5", padding: "16px", background: "#fff" }}><div style={{ width: "55%", height: "9px", borderRadius: "5px", background: "#121611" }} /><div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "14px" }}><i style={{ width: "12px", height: "12px", borderRadius: "4px", background: "#D2F53F" }} /><i style={{ width: "90px", height: "6px", borderRadius: "3px", background: "#e4dfd5" }} /></div><div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "9px" }}><i style={{ width: "12px", height: "12px", borderRadius: "4px", background: "#D2F53F" }} /><i style={{ width: "66px", height: "6px", borderRadius: "3px", background: "#e4dfd5" }} /></div></div></>,
  },
  {
    title: <>{t("Інтерактивний прототип")}</>,
    text: <>{t.rich("<0>Прототип за\u00a024 години</0>\u00a0— тестуєте продукт ще\u00a0до\u00a0розробки.", [<b />])}</>,
    result: <>{t("клікабельний прототип")}</>,
    chip: <>{t("За 24 години")}</>,
    art: <><div style={{ position: "absolute", left: "16px", top: "16px", right: "70px", bottom: "-10px", borderRadius: "12px", background: "#fff", border: "1px solid #e4dfd5", padding: "12px" }}><div style={{ display: "flex", gap: "5px" }}><i style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e7b8a8" }} /><i style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#ead9a0" }} /><i style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#c9dcb0" }} /></div><div style={{ marginTop: "12px", width: "70%", height: "9px", borderRadius: "5px", background: "#121611" }} /><div style={{ marginTop: "8px", width: "85%", height: "6px", borderRadius: "3px", background: "#e4dfd5" }} /></div><div style={{ position: "absolute", right: "14px", top: "20px", width: "74px", height: "120px", borderRadius: "14px", background: "#121611", padding: "6px" }}><div style={{ height: "100%", borderRadius: "9px", background: "#D2F53F" }} /></div></>,
  },
  {
    title: <>{t("Дизайн")}</>,
    text: <>{t.rich("<0>Фінальні макети</0> у\u00a0стилі бренду та\u00a0дизайн-система для росту.", [<b />])}</>,
    result: <>{t("макети й\u00a0дизайн-система")}</>,
    chip: <>{t("Дизайн-система")}</>,
    art: <><div style={{ position: "absolute", left: "20px", top: "22px", display: "flex", gap: "8px" }}><i style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#121611" }} /><i style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#D2F53F" }} /><i style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#e6e8df" }} /></div><div style={{ position: "absolute", right: "20px", top: "12px", fontSize: "52px", lineHeight: "64px", fontWeight: "800", letterSpacing: "-0.04em", color: "#121611" }}>{t("Аа")}</div><div style={{ position: "absolute", right: "20px", bottom: "18px", width: "84px", height: "18px", borderRadius: "9px", background: "#e4dfd5" }} /></>,
  },
  {
    title: <>{t("Розробка та\u00a0інтеграція")}</>,
    text: <>{t.rich("<0>Код без втрат дизайну</0>\u00a0— дизайн і\u00a0код в\u00a0одних руках. Підключаємо форми й\u00a0сервіси.", [<b />])}</>,
    result: <>{t("робоча версія онлайн")}</>,
    chip: <>{t("Форми й\u00a0сервіси")}</>,
    light: true,
    art: <><div style={{ position: "absolute", left: "16px", right: "16px", top: "16px", bottom: "-10px", borderRadius: "12px", background: "#121611", padding: "16px", display: "flex", flexDirection: "column", gap: "9px" }}><i style={{ width: "40%", height: "6px", borderRadius: "3px", background: "#D2F53F" }} /><i style={{ width: "62%", height: "6px", marginLeft: "16px", borderRadius: "3px", background: "#6b6f66" }} /><i style={{ width: "48%", height: "6px", marginLeft: "32px", borderRadius: "3px", background: "#ffffff" }} /><i style={{ width: "30%", height: "6px", marginLeft: "16px", borderRadius: "3px", background: "#6b6f66" }} /></div></>,
  },
  {
    title: <>{t("Тестування і\u00a0запуск")}</>,
    text: <>{t.rich("<0>Перевіряємо кожен екран</0> на\u00a0всіх пристроях і\u00a0запускаємо продукт.", [<b />])}</>,
    result: <>{t("готово до\u00a0запуску")}</>,
    chip: <>{t("Усі пристрої")}</>,
    art: <><div style={{ position: "absolute", left: "20px", top: "18px", width: "150px", height: "92px", borderRadius: "10px", border: "5px solid #121611", background: "#e6e8df" }} /><div style={{ position: "absolute", right: "64px", top: "36px", width: "62px", height: "88px", borderRadius: "10px", border: "5px solid #121611", background: "#fff" }} /><div style={{ position: "absolute", right: "20px", top: "54px", width: "42px", height: "78px", borderRadius: "10px", border: "4px solid #121611", background: "#D2F53F" }} /></>,
  },
];
const LAST = 4;

/** «Етапи» on phones: a swipe slider of light cards with arrows and dots below. */
export default function MobileStages() {
  const t = useT();
  const STAGES = useMemo(() => stages(t), [t]);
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
      <div className="stg-track" ref={track} onScroll={onScroll} tabIndex={0} role="group" aria-label={t("Етапи роботи")}>
        {STAGES.map((s, i) => (
          <article key={i} className={`stg-card${i === cur ? " is-on" : ""}`}>
            <p className="stg-num">{t.rich("Етап <0/> з\u00a0<1/>", [i + 1, STAGES.length])}</p>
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
            <p className="stg-res"><span>{t.rich("Результат: <0><1/></0>", [<b />, s.result])}</span></p>
          </article>
        ))}
      </div>
      <div className="stg-nav">
        <button type="button" aria-label={t("Попередній етап")} disabled={cur === 0} onClick={() => go(-1)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <div className="stg-dots" aria-hidden="true">
          {STAGES.map((_, i) => (
            <span key={i} className={i === cur ? "is-on" : undefined} />
          ))}
        </div>
        <button type="button" aria-label={t("Наступний етап")} disabled={cur === LAST} onClick={() => go(1)}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
        </button>
      </div>
    </div>
  );
}
