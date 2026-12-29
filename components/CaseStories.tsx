"use client";

import { useT } from "@/components/LangProvider";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { covers } from "./case-covers";
import { CASES } from "./cases-data";

const N = CASES.length;

/**
 * «Кейси» on phones: stories. Round avatars and a tap on the left / right part of the card switch cases, a swipe works too;
 * the bar on top fills in 6 s and moves on by itself. It waits while the card is off screen, pressed, or the case is open.
 */
export default function CaseStories() {
  const t = useT();
  const COVERS = useMemo(() => covers(t), [t]);
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(0);
  const [seen, setSeen] = useState(false);
  const [held, setHeld] = useState(false);
  const [modal, setModal] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const down = useRef<{ x: number; t: number } | null>(null);
  const swallow = useRef(false);

  const go = useCallback((d: number) => {
    setDir(d);
    setActive((a) => (a + d + N) % N);
  }, []);

  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const ro = new ResizeObserver(() => el.style.setProperty("--cz-z", String(el.clientWidth / 720)));
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    const onModal = (e: Event) => setModal((e as CustomEvent<boolean>).detail);
    window.addEventListener("case-modal", onModal);
    return () => {
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("case-modal", onModal);
    };
  }, []);

  const onDown = (e: PointerEvent) => {
    swallow.current = false;
    down.current = { x: e.clientX, t: Date.now() };
    setHeld(true);
  };
  const onUp = (e: PointerEvent) => {
    setHeld(false);
    const d = down.current;
    down.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    // a swipe switches here; a long press only pauses. Neither may count as a tap afterwards.
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    swallow.current = Math.abs(dx) > 40 || Date.now() - d.t > 350;
  };
  const cancel = () => {
    down.current = null;
    setHeld(false);
  };
  const tap = (d: number) => {
    if (swallow.current) swallow.current = false;
    else go(d);
  };

  const cur = CASES[active];
  return (
    <div className="stz">
      <div className="stz-avas">
        {CASES.map((c, i) => (
          <button
            key={c.slug}
            type="button"
            className={`stz-ava${i === active ? " is-on" : i < active ? " is-done" : ""}`}
            aria-label={t("Кейс {name}", { name: c.name })}
            aria-pressed={i === active}
            onClick={() => {
              setDir(Math.sign(i - active));
              setActive(i);
            }}
          >
            <span className="stz-ring">
              <span style={{ background: c.ava }}>{c.initials}</span>
            </span>
            {c.name.split(" ")[0]}
          </button>
        ))}
      </div>

      <div ref={card} className={`stz-card${seen && !held && !modal ? "" : " is-paused"}`} onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={cancel} onPointerLeave={cancel}>
        <div className="stz-bars" aria-hidden="true">
          {CASES.map((c, i) => (
            <span key={c.slug}>
              {i < active && <i />}
              {i === active && <i key={active} className="is-run" onAnimationEnd={() => go(1)} />}
            </span>
          ))}
        </div>
        <button type="button" className="stz-tap stz-tap--prev" onClick={() => tap(-1)} aria-label={t("Попередній кейс")} />
        <button type="button" className="stz-tap stz-tap--next" onClick={() => tap(1)} aria-label={t("Наступний кейс")} />

        {/* all cases share one grid cell, so the card is always as tall as the longest one and the page never jumps */}
        <div className="stz-stack">
          {CASES.map((c, i) => (
            <div key={c.slug} className={`stz-slide${i === active ? ` is-on${dir > 0 ? " is-next" : dir < 0 ? " is-prev" : ""}` : ""}`} aria-hidden={i !== active}>
              <div className="stz-head">
                <span style={{ background: c.ava } as CSSProperties} aria-hidden="true">{c.initials}</span>
                <div>
                  <h3>{c.name}</h3>
                  <p>{t(c.type)}</p>
                </div>
              </div>
              <div className="stz-cover" aria-hidden="true">{COVERS[c.slug]}</div>
              <div className="stz-text">
                <p className="stz-label is-lime">{t(c.reqLabel ?? "Запит клієнта")}</p>
                <p className="stz-req">{t(c.req)}</p>
                <p className="stz-label">{t("Що зробили")}</p>
                <ul>
                  {c.chips.map((chip) => (
                    <li key={chip}>{t(chip)}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="stz-foot">
          <span>{t("Торкніться, щоб гортати")}</span>
          <button type="button" className="stz-more" data-case={cur.slug} aria-label={t("Детальніше про кейс {name}", { name: cur.name })}>
            {t("Детальніше")}
            <span aria-hidden="true">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#D2F53F" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9" /></svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
