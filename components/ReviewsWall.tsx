"use client";

import { useRef, useState, type ReactNode } from "react";

/** «Показати всі відгуки» for the reviews wall: opens the hidden cards, «Згорнути» closes them and scrolls back up. */
export default function ReviewsWall({ children, all, short, less }: { children: ReactNode; all: string; short: string; less: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const toggle = () => {
    if (open) ref.current?.closest("section")?.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(!open);
  };
  return (
    <>
      <div ref={ref} className={`rw-wall${open ? " is-open" : ""}`}>
        <div className="rw-cols">{children}</div>
        <div aria-hidden="true" className="rw-fade" />
      </div>
      <div className="rw-more">
        <button type="button" className="rw-more__btn" aria-expanded={open} onClick={toggle}>
          <span className="rw-more__all">{open ? less : all}</span>
          <span className="rw-more__short">{open ? less : short}</span>
          <span className={`rw-more__ico${open ? " is-up" : ""}`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
          </span>
        </button>
      </div>
    </>
  );
}
