"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** A real case's cover that comes alive on hover (desktop), like a short demo video, with no cursor:
 *  the picture slowly zooms towards a button or card, the button gets "pressed" (a lime tap flash),
 *  and the next screen of the case comes in, then the next, in a loop. Leaving the picture brings the cover back.
 *  Frames: the case's own screenshots, with the point (in % of the picture) that is pressed on each. */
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
  const [zoom, setZoom] = useState(false);
  const [click, setClick] = useState(0);
  const timers = useRef<number[]>([]);

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => clear, []);

  if (!frames) return <>{children}</>;

  const later = (ms: number, fn: () => void) => { timers.current.push(window.setTimeout(fn, ms)); };
  const step = (i: number) => {
    const f = frames[i];
    void f;
    later(60, () => setZoom(true)); // the camera moves in towards the button
    later(1500, () => setClick((n) => n + 1)); // the button is pressed
    later(1950, () => {
      setZoom(false);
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
    setClick(0);
    step(0);
  };
  const stop = () => { clear(); setOn(false); setZoom(false); setCur(0); setClick(0); };
  const f = frames[cur];

  return (
    <div className={`case-live${on ? " is-on" : ""}`} onPointerEnter={start} onPointerLeave={stop}>
      {children}
      {loaded && (
        <div className="case-live__stage" aria-hidden="true">
          {frames.map((fr, i) => (
            <img
              key={fr.src}
              src={fr.src}
              alt=""
              decoding="async"
              className={`case-live__shot${i === cur && on ? " is-cur" : ""}${i === cur && on && zoom ? " is-zoom" : ""}${i === cur && click ? " is-press" : ""}`}
              style={{ transformOrigin: `${fr.x}% ${fr.y}%` }}
              data-press={i === cur ? click : undefined}
            />
          ))}
          <span key={click} className={`case-live__tap${click ? " is-go" : ""}`} style={{ left: `${f.x}%`, top: `${f.y}%` }} />
        </div>
      )}
    </div>
  );
}
