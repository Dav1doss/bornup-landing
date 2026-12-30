"use client";

import { useEffect, useState } from "react";
import { useT } from "./LangProvider";

/** Phones only: a round lime «Обговорити проєкт» button fixed bottom-right, under «Вгору».
 *  It shows after one screen of scrolling and hides while the contact form is on screen. Opens the lead popup (#contact). */
export default function TalkFab() {
  const t = useT();
  const [on, setOn] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const c = document.getElementById("contact");
      const r = c?.getBoundingClientRect();
      const formOnScreen = !!r && r.top < window.innerHeight * 0.8 && r.bottom > 0;
      setOn(window.scrollY > window.innerHeight * 0.9 && !formOnScreen);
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
  return (
    <a href="#contact" className={`talk-fab only-phone${on ? " is-on" : ""}`} aria-label={t("Обговорити проєкт")} tabIndex={on ? 0 : -1}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-4-.9L3 20l1.1-4.2A8.4 8.4 0 0 1 3 11.5 8.6 8.6 0 0 1 12 3a8.6 8.6 0 0 1 9 8.5z" />
        <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" strokeWidth="2.6" />
      </svg>
    </a>
  );
}
