"use client";

import { useEffect } from "react";

/**
 * «Стек» on phones: the cards stick under the header one by one and pile up (after the «Експертиза» block on
 * redisaas.digital). A card that is being covered shrinks a little and dims, so the pile reads as depth.
 */
export default function StackStick() {
  useEffect(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".stack__grid .stack__card"));
    if (!cards.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (getComputedStyle(cards[0]).position !== "sticky") {
        cards.forEach((c) => { c.style.transform = ""; c.style.filter = ""; });
        return;
      }
      const tops = cards.map((c) => parseFloat(getComputedStyle(c).top) || 0);
      const rects = cards.map((c) => c.getBoundingClientRect());
      cards.forEach((c, i) => {
        let covered = 0;
        for (let j = i + 1; j < cards.length; j++) {
          const f = 1 - (rects[j].top - tops[j]) / Math.max(1, rects[i].height);
          covered += Math.min(1, Math.max(0, f));
        }
        c.style.transform = covered ? `scale(${1 - 0.045 * covered})` : "";
        c.style.filter = covered ? `brightness(${1 - 0.06 * Math.min(covered, 2)})` : "";
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
