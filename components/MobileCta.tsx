"use client";

import { useEffect, useState } from "react";

/**
 * Phones only: «Обговорити проєкт» stays fixed at the bottom of the screen on a soft blurred gradient.
 * It steps aside while the hero, the contact form or the footer is on screen (they have their own CTA).
 */
export default function MobileCta() {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const targets = ["#top, .hero", "#start", "footer"].map((q) => document.querySelector(q)).filter(Boolean) as Element[];
    const seen = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
        setHidden(seen.size > 0);
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);
  return (
    <div className={`mcta${hidden ? " is-hidden" : ""}`} aria-hidden={hidden}>
      <a className="btn-lime-pill mcta__btn" href="#contact" tabIndex={hidden ? -1 : 0}>
        <span>Обговорити проєкт</span>
        <span className="btn-dot" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
            <path d="M7 17L17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </span>
      </a>
    </div>
  );
}
