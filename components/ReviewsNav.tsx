"use client";

import { useEffect } from "react";

/**
 * Review slider. The arrows move one card at a time and loop:
 * «next» on the last card goes back to the first, «previous» on the first goes to the last.
 */
export default function ReviewsNav() {
  useEffect(() => {
    const grid = document.querySelector<HTMLElement>(".rev-grid");
    const btns = Array.from(document.querySelectorAll<HTMLButtonElement>(".rev-nav .rb"));
    if (!grid || !btns.length) return;
    const go = (e: Event) => {
      const dir = Number((e.currentTarget as HTMLElement).dataset.dir);
      const card = grid.querySelector<HTMLElement>(".rev-card");
      const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
      const step = (card?.offsetWidth ?? grid.clientWidth) + gap;
      const max = grid.scrollWidth - grid.clientWidth;
      let to = grid.scrollLeft + dir * step;
      if (dir > 0 && grid.scrollLeft >= max - 2) to = 0;
      else if (dir < 0 && grid.scrollLeft <= 2) to = max;
      grid.scrollTo({ left: to, behavior: "smooth" });
    };
    btns.forEach((b) => b.addEventListener("click", go));
    return () => btns.forEach((b) => b.removeEventListener("click", go));
  }, []);
  return null;
}
