"use client";

import { useEffect } from "react";

/** Review slider: the arrows move one card at a time and dim at either end. */
export default function ReviewsNav() {
  useEffect(() => {
    const grid = document.querySelector<HTMLElement>(".rev-grid");
    const btns = Array.from(document.querySelectorAll<HTMLButtonElement>(".rev-nav .rb"));
    if (!grid || !btns.length) return;
    const update = () => {
      const max = grid.scrollWidth - grid.clientWidth;
      btns.forEach((b) => {
        const dir = Number(b.dataset.dir);
        b.disabled = max <= 2 || (dir < 0 ? grid.scrollLeft <= 2 : grid.scrollLeft >= max - 2);
      });
    };
    const go = (e: Event) => {
      const dir = Number((e.currentTarget as HTMLElement).dataset.dir);
      const card = grid.querySelector<HTMLElement>(".rev-card");
      const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
      grid.scrollBy({ left: dir * ((card?.offsetWidth ?? grid.clientWidth) + gap), behavior: "smooth" });
    };
    btns.forEach((b) => b.addEventListener("click", go));
    grid.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(grid);
    update();
    return () => {
      btns.forEach((b) => b.removeEventListener("click", go));
      grid.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);
  return null;
}
