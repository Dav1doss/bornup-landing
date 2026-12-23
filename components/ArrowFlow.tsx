"use client";

import { useEffect } from "react";

/**
 * Button arrows: the round plate turns on hover (interactions.css); if the mouse stays, a soft gradient keeps
 * running over the plate, the arrow itself keeps its colour. One component for the whole site: it finds the ↗ icon
 * of any hovered link or button. The gradient is `.dot-flow` in interactions.css.
 */
const ARROW = 'svg:has(> path[d^="M7 17L17 7"])';
/** Wait for the turn to finish. */
const DELAY = 380;
const FADE = 300;

const rgba = (color: string) => (color.match(/[\d.]+/g) ?? []).map(Number);

export default function ArrowFlow() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let host: Element | null = null;
    let plate: HTMLElement | null = null;
    let timer = 0;
    const stop = () => {
      clearTimeout(timer);
      const old = plate;
      if (old) {
        old.classList.remove("is-on");
        setTimeout(() => {
          if (!old.classList.contains("is-on")) old.classList.remove("dot-flow", "is-dark");
        }, FADE);
      }
      host = plate = null;
    };
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const next = (e.target as Element).closest("a, button");
      if (next === host) return;
      stop();
      if (!next || next.matches(":disabled")) return;
      const arrow = [...next.querySelectorAll(ARROW)].find((a) => a.getClientRects().length);
      const found = arrow?.parentElement;
      if (!found || found === next) return;
      host = next;
      timer = window.setTimeout(async () => {
        // the plate may still be changing its colour
        await Promise.allSettled(next.getAnimations({ subtree: true }).filter((a) => a instanceof CSSTransition).map((a) => a.finished));
        if (host !== next) return;
        const [r, g, b, a = 1] = rgba(getComputedStyle(found).backgroundColor);
        if (!a) return; // an arrow without a plate
        plate = found;
        plate.classList.toggle("is-dark", r * 0.3 + g * 0.6 + b * 0.1 < 128);
        plate.classList.add("dot-flow", "is-on");
      }, DELAY);
    };
    document.addEventListener("pointerover", onOver);
    document.documentElement.addEventListener("pointerleave", stop);
    return () => {
      stop();
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", stop);
    };
  }, []);

  return null;
}
