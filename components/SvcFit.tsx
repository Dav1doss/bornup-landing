"use client";

import { useEffect } from "react";

/** Desktop size of each service illustration (in card order). Narrower screens draw it at this size and zoom it to fit. */
const SIZES: [number, number][] = [
  [686, 353],
  [474, 110],
  [474, 110],
  [369, 170],
  [369, 176],
  [369, 200],
];

export default function SvcFit() {
  useEffect(() => {
    const ills = Array.from(document.querySelectorAll<HTMLElement>("#services .svc-card > .svc-ill"));
    const fit = () => {
      const narrow = window.innerWidth < 1200;
      ills.forEach((el, i) => {
        const [w, h] = SIZES[i] ?? [400, 200];
        if (!narrow) {
          el.classList.remove("is-fit");
          el.style.removeProperty("--z");
          return;
        }
        el.classList.add("is-fit");
        el.style.setProperty("--w", `${w}px`);
        el.style.setProperty("--h", `${h}px`);
        const side = window.innerWidth < 768 ? 32 : 16; // side margins
        el.style.setProperty("--side", `${side}px`);
        // tablets: the last card is split in two, text and picture
        const box = (el.parentElement?.clientWidth ?? w) / (i === 5 && window.innerWidth >= 768 ? 2 : 1);
        const avail = box - 2 * side;
        el.style.setProperty("--z", String(Math.min(1.4, avail / w)));
        el.style.removeProperty("--dy");
        el.parentElement?.classList.remove("is-eq");
        el.parentElement?.style.removeProperty("height");
      });
      // phones: every card as tall as the tallest; the picture's panel takes the extra room and the drawing sits in its middle
      // (or stays on the bottom edge where it bleeds out of the card, as in «Корпоративні сайти»)
      if (window.innerWidth < 768) {
        const cards = ills.map((el) => el.parentElement as HTMLElement);
        const tallest = Math.max(...cards.map((c) => c.offsetHeight));
        ills.forEach((el, i) => {
          const card = cards[i];
          const extra = tallest - card.offsetHeight;
          card.classList.add("is-eq");
          card.style.height = `${tallest}px`;
          if (extra <= 0) return;
          const [, h] = SIZES[i] ?? [400, 200];
          const z = parseFloat(el.style.getPropertyValue("--z")) || 1;
          const boxH = h + extra / z;
          el.style.setProperty("--h", `${boxH}px`);
          const bleeds = parseFloat(getComputedStyle(el).marginBottom) === 0;
          el.style.setProperty("--dy", String(bleeds ? boxH - h : (boxH - h) / 2));
        });
      }
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return null;
}
