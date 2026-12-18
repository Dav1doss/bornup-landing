"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { STAGE_CARDS, STAGE_ROWS } from "./stages";

const COUNT = STAGE_ROWS.length;
/** Extra scroll distance (in viewport heights) spent on each stage while the section is pinned. */
const STEP_VH = 55;

type Ctx = { active: number; setActive: (i: number) => void; scrollMode: boolean };
const StageCtx = createContext<Ctx>({ active: 1, setActive: () => {}, scrollMode: false });

/**
 * Pins the "Етапи" grid while the page scrolls past it and maps scroll progress to the open stage.
 * On phones (or with reduced motion) it falls back to a tap-to-open accordion.
 */
export function ProcessScroll({ children }: { children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(1);
  const [scrollMode, setScrollMode] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setScrollMode(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!scrollMode) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = outer.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const span = r.height - window.innerHeight;
        const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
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

  // Clicking a stage while pinned scrolls the page to that stage's slice.
  const jump = (i: number) => {
    const el = outer.current;
    if (!scrollMode || !el) return setActive(i);
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + span * ((i + 0.5) / COUNT), behavior: "smooth" });
  };

  return (
    <StageCtx.Provider value={{ active, setActive: jump, scrollMode }}>
      <div ref={outer} className={`proc-scroll${scrollMode ? " is-pinned" : ""}`} style={scrollMode ? { height: `calc(100vh + ${COUNT * STEP_VH}vh)` } : undefined}>
        <div className="proc-sticky" style={scrollMode ? { position: "sticky", top: 84 } : undefined}>
          {children}
        </div>
      </div>
    </StageCtx.Provider>
  );
}

export default function ProcessStages() {
  const { active, setActive, scrollMode } = useContext(StageCtx);
  return (
    <div
      className="proc-plate"
      style={{ position: "relative", borderRadius: 30, background: "#f7f5f0", border: "1px solid #ece8df", boxShadow: "0 1px 0 rgba(255,255,255,.7) inset, 0 24px 50px rgba(60,70,20,.08)", padding: 8, overflow: "hidden" }}
    >
      {scrollMode && (
        <div className="proc-progress" aria-hidden="true">
          {STAGE_ROWS.map((_, i) => (
            <span key={i} className={i <= active ? "is-on" : ""} />
          ))}
        </div>
      )}
      {STAGE_ROWS.map((row, i) => {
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
              <div>{STAGE_CARDS[i]}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
