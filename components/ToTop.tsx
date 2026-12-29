"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "./LangProvider";

const R = 25;
const LEN = 2 * Math.PI * R;

/** «Вгору»: a dark glass circle in the bottom-right corner with a lime ring that fills as the page is read.
 * It appears after one screen of scrolling and eases the page back to the top. Styles: «To top» at the end of app/interactions.css. */
export default function ToTop() {
  const t = useT();
  const [on, setOn] = useState(false);
  const ring = useRef<SVGCircleElement>(null);
  useEffect(() => {
    const check = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      setOn(window.scrollY > window.innerHeight * 0.9);
      if (ring.current) ring.current.style.strokeDashoffset = String(LEN * (1 - p));
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);
  const up = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <button type="button" className={`to-top${on ? " is-on" : ""}`} onClick={up} aria-label={t("Вгору")} title={t("Вгору")} tabIndex={on ? 0 : -1}>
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
