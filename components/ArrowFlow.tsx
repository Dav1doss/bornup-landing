"use client";

import { useEffect, useRef } from "react";

/**
 * Button arrows: the dot turns on hover (interactions.css); if the mouse stays, a soft gradient keeps running
 * along the arrow. One component for the whole site: it finds the ↗ icon of any hovered link or button.
 */
const ARROW = 'svg:has(> path[d^="M7 17L17 7"])';
/** Wait for the turn to finish. */
const DELAY = 380;
/** Arrow colour and the colour that runs through it: a dark arrow on lime, a white one on black. */
const KINDS = [
  ["arrow-flow-dark", "#121611", "#ffffff"],
  ["arrow-flow-light", "#ffffff", "#B9E600"],
];

export default function ArrowFlow() {
  const defs = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let host: Element | null = null;
    let icon: SVGElement | null = null;
    let timer = 0;
    const stop = () => {
      clearTimeout(timer);
      icon?.style.removeProperty("stroke");
      host = icon = null;
    };
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const next = (e.target as Element).closest("a, button");
      if (next === host) return;
      stop();
      const arrows = next && !next.matches(":disabled") ? next.querySelectorAll<SVGElement>(ARROW) : [];
      const found = [...arrows].find((a) => a.getClientRects().length);
      if (!found) return;
      host = next;
      timer = window.setTimeout(async () => {
        // the dot may still be changing its colour
        await Promise.allSettled(next!.getAnimations({ subtree: true }).filter((a) => a instanceof CSSTransition).map((a) => a.finished));
        if (host !== next) return;
        icon = found;
        const [r, g, b] = getComputedStyle(icon).color.match(/[\d.]+/g)!.map(Number);
        const kind = r * 0.3 + g * 0.6 + b * 0.1 < 128 ? 0 : 1;
        // the run starts from its first frame, where the arrow still has its plain colour
        defs.current!.querySelectorAll("animateTransform").forEach((a) => (a as SVGAnimationElement).beginElement());
        icon.style.stroke = `url(#${KINDS[kind][0]})`;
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

  return (
    <svg ref={defs} width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        {KINDS.map(([id, base, run]) => (
          <linearGradient key={id} id={id} gradientUnits="userSpaceOnUse" x1="2" y1="22" x2="22" y2="2">
            <stop offset="0.12" stopColor={base} />
            <stop offset="0.5" stopColor={run} />
            <stop offset="0.88" stopColor={base} />
            <animateTransform attributeName="gradientTransform" type="translate" begin="indefinite" dur="1.7s" repeatCount="indefinite" calcMode="spline" values="-15 15;15 -15;15 -15" keyTimes="0;0.82;1" keySplines="0.45 0 0.55 1;0 0 1 1" />
          </linearGradient>
        ))}
      </defs>
    </svg>
  );
}
