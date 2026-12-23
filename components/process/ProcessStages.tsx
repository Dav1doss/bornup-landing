"use client";

import { useT } from "@/components/LangProvider";
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { stageCards, stageRows } from "./stages";

const COUNT = 5;
/** Where the pinned block sticks: just under the fixed header. */
const PIN_TOP = 84;
/** Scroll distance (px) spent on each stage while the section is pinned. */
const STEP_PX = 200;

type Ctx = { active: number; setActive: (i: number) => void; scrollMode: boolean };
const StageCtx = createContext<Ctx>({ active: 1, setActive: () => {}, scrollMode: false });

/**
 * Pins the "Етапи" grid while the page scrolls past it and maps scroll progress to the open stage.
 * With reduced motion (or a very low window) it falls back to a tap-to-open accordion. Phones show MobileStages instead.
 */
export function ProcessScroll({ children }: { children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [innerH, setInnerH] = useState(0);
  const [active, setActive] = useState(1);
  const [scrollMode, setScrollMode] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (min-height: 660px) and (max-width: 1199px) and (prefers-reduced-motion: no-preference), (min-width: 1200px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setScrollMode(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // The track is only as tall as the pinned content plus the scroll spent on the stages,
  // so once the last stage is reached the next section is already coming into view.
  useEffect(() => {
    if (!scrollMode || !inner.current) return;
    // Only grows: the open card changes height between stages, and a shrinking track would make the page jump.
    const ro = new ResizeObserver(([e]) => setInnerH((h) => Math.max(h, Math.ceil(e.contentRect.height))));
    ro.observe(inner.current);
    return () => ro.disconnect();
  }, [scrollMode]);

  useEffect(() => {
    if (!scrollMode) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = outer.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const span = COUNT * STEP_PX;
        const p = Math.min(1, Math.max(0, (PIN_TOP - r.top) / span));
        setActive(Math.min(COUNT - 1, Math.floor(p * COUNT)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [scrollMode]);

  // Mouse wheel / trackpad while pinned: one gesture = one stage. The page doesn't creep through the
  // track; each new gesture jumps straight to the next (or previous) stage's slice. Past the first or
  // last stage the wheel scrolls the page as usual.
  useEffect(() => {
    if (!scrollMode) return;
    let lastEvt = 0;
    let lastSwitch = 0;
    let switched = false;
    const onWheel = (e: WheelEvent) => {
      const el = outer.current;
      if (!el || e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      const now = performance.now();
      const newGesture = now - lastEvt > 160;
      lastEvt = now;
      if (newGesture) switched = false;
      // The rest of a gesture that already switched a stage is swallowed, so it can't carry the page on.
      if (switched) return e.preventDefault();
      const top = el.getBoundingClientRect().top;
      const offset = PIN_TOP - top;
      if (offset < -2 || offset > COUNT * STEP_PX) return;
      const cur = Math.min(COUNT - 1, Math.max(0, Math.floor(offset / STEP_PX)));
      const dir = e.deltaY > 0 ? 1 : -1;
      const next = cur + dir;
      if (next < 0 || next >= COUNT) return;
      e.preventDefault();
      if (!newGesture || now - lastSwitch < 350) return;
      lastSwitch = now;
      switched = true;
      const base = top + window.scrollY - PIN_TOP;
      window.scrollTo({ top: base + next * STEP_PX + 4, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [scrollMode]);

  // Clicking a stage while pinned scrolls the page to that stage's slice.
  const jump = (i: number) => {
    const el = outer.current;
    if (!scrollMode || !el) return setActive(i);
    const top = el.getBoundingClientRect().top + window.scrollY - PIN_TOP;
    window.scrollTo({ top: top + COUNT * STEP_PX * ((i + 0.5) / COUNT), behavior: "smooth" });
  };

  return (
    <StageCtx.Provider value={{ active, setActive: jump, scrollMode }}>
      <div ref={outer} className={`proc-scroll${scrollMode ? " is-pinned" : ""}`} style={scrollMode && innerH ? { height: innerH + COUNT * STEP_PX } : undefined}>
        <div ref={inner} className="proc-sticky" style={scrollMode ? { position: "sticky", top: PIN_TOP } : undefined}>
          {children}
        </div>
      </div>
    </StageCtx.Provider>
  );
}

export default function ProcessStages() {
  const { active, setActive, scrollMode } = useContext(StageCtx);
  const t = useT();
  const cards = useMemo(() => stageCards(t), [t]);
  const rows = useMemo(() => stageRows(t), [t]);
  return (
    <div
      className="proc-plate"
      style={{ position: "relative", borderRadius: 30, background: "#f7f5f0", border: "1px solid #ece8df", padding: 8, overflow: "hidden" }}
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
