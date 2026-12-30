"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** A real case's cover that comes alive on hover (desktop): a cursor walks to a button or a card, clicks it,
 *  and the next screen of the case slides in, then the next, in a loop. Leaving the picture brings the cover back.
 *  Frames: the case's own screenshots, with the point (in % of the picture) that the cursor clicks on each. */
type Frame = { src: string; x: number; y: number };

const FRAMES: Record<string, Frame[]> = {
  "fashion-app": [
    { src: "/cases/fashion-app-cover.webp", x: 47, y: 44 },
    { src: "/cases/fashion-app-1.webp", x: 57, y: 89 },
    { src: "/cases/fashion-app-2.webp", x: 69, y: 74 },
    { src: "/cases/fashion-app-3.webp", x: 39, y: 67 },
    { src: "/cases/fashion-app-4.webp", x: 67, y: 87 },
  ],
  coresync: [
    { src: "/cases/coresync-cover.webp", x: 33, y: 47 },
    { src: "/cases/coresync-1.webp", x: 59, y: 50 },
    { src: "/cases/coresync-2.webp", x: 23, y: 40 },
    { src: "/cases/coresync-3.webp", x: 32, y: 43 },
  ],
};

export const hasLive = (slug: string) => slug in FRAMES;

export default function CaseLive({ slug, children }: { slug: string; children: ReactNode }) {
  const frames = FRAMES[slug];
  const [on, setOn] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [cur, setCur] = useState(0);
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 86, y: 92 });
  const [click, setClick] = useState(0);
  const timers = useRef<number[]>([]);

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => clear, []);

  if (!frames) return <>{children}</>;

  const later = (ms: number, fn: () => void) => { timers.current.push(window.setTimeout(fn, ms)); };
  const step = (i: number) => {
    const f = frames[i];
    later(250, () => setPos({ x: f.x, y: f.y })); // the cursor walks to the button
    later(1250, () => setClick((n) => n + 1)); // click
    later(1650, () => {
      const next = (i + 1) % frames.length;
      setCur(next); // the next screen comes in
      step(next);
    });
  };
  const start = () => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clear();
    setLoaded(true);
    setOn(true);
    setCur(0);
    setPos({ x: 86, y: 92 });
    step(0);
  };
  const stop = () => { clear(); setOn(false); setCur(0); setPos({ x: 86, y: 92 }); };

  return (
    <div className={`case-live${on ? " is-on" : ""}`} onPointerEnter={start} onPointerLeave={stop}>
      {children}
      {loaded && (
        <div className="case-live__stage" aria-hidden="true">
          {frames.map((f, i) => (
            <img key={f.src} src={f.src} alt="" decoding="async" className={`case-live__shot${i === cur && on ? " is-cur" : ""}`} />
          ))}
          <span className="case-live__cursor" style={{ left: `${pos.x}%`, top: `${pos.y}%` }}>
            <span key={click} className={`case-live__ripple${click ? " is-go" : ""}`} />
            <svg key={`c${click}`} className={click ? "is-click" : ""} width="26" height="26" viewBox="0 0 24 24">
              <path d="M5 3.2 19.2 11l-6.3 1.6-2.9 6.2z" fill="#fff" stroke="#121611" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      )}
    </div>
  );
}
