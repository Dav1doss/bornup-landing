"use client";

import { useEffect, useState } from "react";
import { useT } from "./LangProvider";

/** «Вгору»: a round button in the bottom-right corner. It appears after one screen of scrolling and takes the page back to the top.
 * Styles: «To top» at the end of app/interactions.css. */
export default function ToTop() {
  const t = useT();
  const [on, setOn] = useState(false);
  useEffect(() => {
    const check = () => setOn(window.scrollY > window.innerHeight * 0.9);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  const up = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <button type="button" className={`to-top${on ? " is-on" : ""}`} onClick={up} aria-label={t("Вгору")} title={t("Вгору")} tabIndex={on ? 0 : -1}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5" />
        <path d="M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
