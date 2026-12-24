"use client";

import { useT } from "@/components/LangProvider";
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { stageCards, stageRows } from "./stages";

const COUNT = 5;
/** Height of the fixed header with a little air. */
const HEADER = 84;
/** How far (px) from its resting place the block may be and still catch the wheel. */
const REACH = 180;

type Ctx = { active: number; setActive: (i: number) => void };
const StageCtx = createContext<Ctx>({ active: 1, setActive: () => {} });

/**
 * Opens the stages of the "Етапи" block one by one as the page scrolls. The section keeps its natural height: no
 * tall track around it, so there is no empty space on big screens.
 * - Mouse wheel / trackpad: when the block gets to the middle of the window the page rests, one gesture = one stage;
 *   after the last (or the first, going up) the page scrolls on.
 * - Touch, keyboard, scrollbar: the page is never held, the stage follows the place of the block in the window.
 * With reduced motion (or a very low window) it is a tap-to-open accordion. Phones show MobileStages instead.
 */
export function ProcessScroll({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(1);
  const [scrollMode, setScrollMode] = useState(false);
  const cur = useRef(1);
  /** A stage opened by hand stays until the block has left the window. */
  const byHand = useRef(false);

  const open = (i: number) => {
    cur.current = i;
    setActive(i);
  };

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (min-height: 660px) and (max-width: 1199px) and (prefers-reduced-motion: no-preference), (min-width: 1200px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setScrollMode(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!scrollMode) return;
    let raf = 0;
    let lastWheel = -1e4;
    let lastSwitch = 0;
    let held = false;

    const place = () => {
      const r = box.current!.getBoundingClientRect();
      // rests in the middle of the window under the header
      return { top: r.top, h: r.height, rest: Math.max(HEADER, (innerHeight + HEADER - r.height) / 2) };
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || !e.deltaY || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      const now = performance.now();
      const newGesture = now - lastWheel > 160;
      lastWheel = now;
      if (newGesture) held = false;
      const { top, h, rest } = place();
      if (h > innerHeight - HEADER + 24) return; // doesn't fit: never hold the page
      const delta = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1);
      const dir = delta > 0 ? 1 : -1;
      // px left to the resting place in the direction of the scroll; negative = already past it
      const left = (top - rest) * dir;
      const next = cur.current + dir;
      const can = next >= 0 && next < COUNT;
      // The rest of a gesture that has just opened a stage must not carry the page on.
      if (held && Math.abs(left) < REACH) e.preventDefault();
      else if (!can || left > Math.max(40, Math.abs(delta)) || left < -REACH) return;
      else e.preventDefault();
      byHand.current = false;
      if (Math.abs(left) > 2 && !held) window.scrollBy({ top: top - rest, behavior: "smooth" });
      const arrived = left > 40;
      const steady = Math.abs(delta) >= 80 && now - lastSwitch > 650; // a wheel turned without a pause
      if (can && !arrived && (held ? steady : now - lastSwitch > 350)) {
        lastSwitch = now;
        open(next);
      }
      held = true;
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!box.current) return;
        const { top, h } = place();
        const below = top >= innerHeight;
        if (below || top + h <= HEADER) {
          byHand.current = false;
          return open(below ? 0 : COUNT - 1);
        }
        if (byHand.current || performance.now() - lastWheel < 1200) return;
        const from = Math.min(innerHeight * 0.62, innerHeight - h * 0.65);
        const to = HEADER - h * 0.2;
        const p = Math.min(1, Math.max(0, (from - top) / Math.max(1, from - to)));
        open(Math.min(COUNT - 1, Math.floor(p * COUNT)));
      });
    };

    onScroll();
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [scrollMode]);

  const pick = (i: number) => {
    byHand.current = true;
    open(i);
  };

  return (
    <StageCtx.Provider value={{ active, setActive: pick }}>
      <div ref={box} className={`proc-scroll${scrollMode ? " is-pinned" : ""}`}>
        {children}
      </div>
    </StageCtx.Provider>
  );
}

export default function ProcessStages() {
  const { active, setActive } = useContext(StageCtx);
  const t = useT();
  const cards = useMemo(() => stageCards(t), [t]);
  const rows = useMemo(() => stageRows(t), [t]);
  const plate = useRef<HTMLDivElement>(null);

  // All cards are as tall as the tallest one, and the plate keeps its height while one card folds and another opens:
  // the block (and the air below it) is the same on every stage and the page below doesn't move.
  useEffect(() => {
    const el = plate.current!;
    const cardEls = [...el.querySelectorAll<HTMLElement>(".proc-card")];
    const rowEls = [...el.querySelectorAll<HTMLElement>(".proc-row-btn")];
    const measure = () => {
      if (!el.offsetWidth) return;
      el.style.removeProperty("--card-h");
      const card = Math.max(...cardEls.map((c) => c.offsetHeight));
      const heights = rowEls.map((r) => r.offsetHeight);
      const around = el.offsetHeight - el.clientHeight + 16; // border and padding
      el.style.setProperty("--card-h", `${card}px`);
      el.style.minHeight = `${around + card + heights.reduce((a, b) => a + b, 0) - Math.max(...heights)}px`;
    };
    // the width of the plate, or the row paddings, which depend on the window height
    const ro = new ResizeObserver(measure);
    ro.observe(rowEls[0]);
    window.addEventListener("resize", measure);
    document.fonts.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div
      ref={plate}
      className="proc-plate"
      style={{ position: "relative", borderRadius: 30, background: "#f7f5f0", border: "1px solid #ece8df", padding: 8, boxSizing: "border-box", overflow: "hidden" }}
    >
      {rows.map((row, i) => {
        const open = i === active;
        return (
          <div key={i} className={`proc-stage${open ? " is-open" : ""}`}>
            <div className="proc-fold proc-fold--row" aria-hidden={open}>
              <div>
                <button type="button" className="proc-row-btn" onClick={() => setActive(i)} aria-expanded={open} tabIndex={open ? -1 : 0}>
                  {row}
                </button>
              </div>
            </div>
            <div className="proc-fold proc-fold--card" aria-hidden={!open}>
              <div>{cards[i]}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
