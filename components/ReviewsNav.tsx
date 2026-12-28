"use client";

import { useEffect } from "react";

/**
 * Endless review slider. The cards are copied once before and once after the real set; when the
 * scroll settles inside a copy it jumps (invisibly) to the same card in the real set. Arrows move
 * one card at a time, swipe and trackpad scrolling loop the same way.
 */
export default function ReviewsNav() {
  useEffect(() => {
    const grid = document.querySelector<HTMLElement>(".rev-grid");
    const btns = Array.from(document.querySelectorAll<HTMLButtonElement>(".rev-nav .rb"));
    if (!grid) return;
    const originals = Array.from(grid.querySelectorAll<HTMLElement>(".rev-card"));
    if (originals.length < 2) return;

    const mark = (el: HTMLElement) => {
      el.setAttribute("aria-hidden", "true");
      el.setAttribute("inert", "");
      el.dataset.clone = "1";
      return el;
    };
    const before = originals.map((c) => mark(c.cloneNode(true) as HTMLElement));
    const after = originals.map((c) => mark(c.cloneNode(true) as HTMLElement));
    before.forEach((c) => grid.insertBefore(c, originals[0]));
    after.forEach((c) => grid.appendChild(c));

    const pad = () => parseFloat(getComputedStyle(grid).paddingLeft) || 0;
    const step = () => {
      const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
      return originals[0].offsetWidth + gap;
    };
    const setWidth = () => step() * originals.length;
    // phones centre the current card, wider screens align it to the left
    const inset = () => (getComputedStyle(originals[0]).scrollSnapAlign.includes("center") ? (grid.clientWidth - originals[0].offsetWidth) / 2 : pad());
    const home = () => originals[0].offsetLeft - grid.offsetLeft - inset();

    const jump = (left: number) => {
      const snap = grid.style.scrollSnapType;
      grid.style.scrollSnapType = "none";
      grid.style.scrollBehavior = "auto";
      grid.scrollLeft = left;
      requestAnimationFrame(() => {
        grid.style.scrollSnapType = snap;
        grid.style.scrollBehavior = "";
      });
    };
    jump(home());

    let t = 0;
    const settle = () => {
      const start = home();
      const w = setWidth();
      const x = grid.scrollLeft;
      if (x < start - step() / 2) jump(x + w);
      else if (x >= start + w - step() / 2) jump(x - w);
    };
    const dots = Array.from(document.querySelectorAll<HTMLElement>(".rev-dots > span"));
    const onScroll = () => {
      const n = originals.length;
      const cur = (((Math.round((grid.scrollLeft - home()) / step()) % n) + n) % n);
      dots.forEach((d, i) => d.classList.toggle("is-on", i === cur));
      clearTimeout(t);
      t = window.setTimeout(settle, 140);
    };
    grid.addEventListener("scroll", onScroll, { passive: true });

    const go = (e: Event) => {
      const dir = Number((e.currentTarget as HTMLElement).dataset.dir);
      grid.scrollBy({ left: dir * step(), behavior: "smooth" });
    };
    btns.forEach((b) => b.addEventListener("click", go));

    const onResize = () => jump(home());
    window.addEventListener("resize", onResize);

    return () => {
      clearTimeout(t);
      grid.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      btns.forEach((b) => b.removeEventListener("click", go));
      [...before, ...after].forEach((c) => c.remove());
    };
  }, []);
  return null;
}
