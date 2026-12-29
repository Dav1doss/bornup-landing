"use client";

import { useEffect } from "react";

/**
 * Softer mouse-wheel scrolling: each wheel notch moves a target and the page eases towards it.
 * Only for a real mouse wheel (trackpads and touch are smooth already), never while a popup or the menu
 * holds the page (body overflow hidden), inside elements that scroll on their own, or with reduced motion.
 * «Етапи» catches the wheel first (its listener is added earlier) — an event it prevented is left alone.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let target = window.scrollY;
    let current = window.scrollY;
    let raf = 0;
    const max = () => document.documentElement.scrollHeight - window.innerHeight;
    const scrollsItself = (el: Element | null, dy: number): boolean => {
      for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
        const s = getComputedStyle(el);
        if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 1) {
          if ((dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) || (dy < 0 && el.scrollTop > 0)) return true;
        }
      }
      return false;
    };
    const isMouseWheel = (e: WheelEvent) => {
      if (e.deltaMode !== 0) return true; // lines or pages: a classic wheel
      const legacy = (e as WheelEvent & { wheelDeltaY?: number }).wheelDeltaY;
      return typeof legacy === "number" && legacy !== 0 && legacy % 120 === 0 && Math.abs(e.deltaX) < 1;
    };
    const step = () => {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.5) current = target;
      window.scrollTo({ top: current, behavior: "instant" as ScrollBehavior });
      raf = current === target ? 0 : requestAnimationFrame(step);
    };
    const onWheel = (e: WheelEvent) => {
      if (e.defaultPrevented || e.ctrlKey || !isMouseWheel(e)) return;
      if (document.body.style.overflow === "hidden") return;
      if (scrollsItself(e.target as Element, e.deltaY)) return;
      // near «Етапи» the page has to stop exactly where that block rests: leave the wheel to it
      const proc = document.getElementById("process");
      if (proc) {
        const r = proc.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.5 && r.bottom > -window.innerHeight * 0.5) {
          if (raf) { cancelAnimationFrame(raf); raf = 0; }
          return;
        }
      }
      e.preventDefault();
      if (!raf) target = current = window.scrollY;
      const dy = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      target = Math.max(0, Math.min(max(), target + dy));
      if (!raf) raf = requestAnimationFrame(step);
    };
    const onScroll = () => {
      if (!raf) target = current = window.scrollY;
    };
    // a click, a key or the scrollbar takes over: stop easing
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      target = current = window.scrollY;
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", stop);
    window.addEventListener("mousedown", stop);
    window.addEventListener("touchstart", stop, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", stop);
      window.removeEventListener("mousedown", stop);
      window.removeEventListener("touchstart", stop);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
