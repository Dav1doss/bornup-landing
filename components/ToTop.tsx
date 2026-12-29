"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "./LangProvider";

const R = 25;
const LEN = 2 * Math.PI * R;

/** «Вгору»: a glass circle (white over light sections, dark over dark ones such as the footer) in the bottom-right corner with a lime ring that fills as the page is read.
 * It appears after one screen of scrolling and eases the page back to the top. Styles: «To top» at the end of app/interactions.css. */
export default function ToTop() {
  const t = useT();
  const [on, setOn] = useState(false);
  const [dark, setDark] = useState(false);
  const [done, setDone] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  useEffect(() => {
    let raf = 0;
    // Is the page under the button dark? Looks for the first opaque background below the button's centre.
    const darkUnder = () => {
      const b = btn.current;
      if (!b) return false;
      const r = b.getBoundingClientRect();
      const stack = document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      for (const top of stack) {
        if (b.contains(top)) continue;
        for (let el: Element | null = top; el; el = el.parentElement) {
          const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
          if (!m) continue;
          const [cr, cg, cb, a = "1"] = m;
          if (+a < 0.5) continue;
          return 0.2126 * +cr + 0.7152 * +cg + 0.0722 * +cb < 110;
        }
        return false;
      }
      return false;
    };
    const check = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      setOn(window.scrollY > window.innerHeight * 0.9);
      setDone(p > 0.995);
      setDark(darkUnder());
      if (ring.current) ring.current.style.strokeDashoffset = String(LEN * (1 - p));
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
    };
  }, []);
  const up = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <button type="button" ref={btn} className={`to-top${on ? " is-on" : ""}${dark ? " is-dark" : ""}${done ? " is-done" : ""}`} onClick={up} aria-label={t("Вгору")} title={t("Вгору")} tabIndex={on ? 0 : -1}>
      <svg className="to-top__ring" viewBox="0 0 56 56" aria-hidden="true">
        <circle cx="28" cy="28" r={R} className="to-top__track" />
        <circle ref={ring} cx="28" cy="28" r={R} className="to-top__bar" style={{ strokeDasharray: LEN, strokeDashoffset: LEN }} />
      </svg>
      <svg className="to-top__arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5" />
        <path d="M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
