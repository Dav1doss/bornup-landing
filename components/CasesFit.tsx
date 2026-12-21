"use client";

import { useEffect } from "react";

/** Below 1200px the case visuals keep their 720×460 design and are zoomed to fit the column. */
export default function CasesFit() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".cz-vis"));
    const fit = () => els.forEach((el) => el.style.setProperty("--cz-z", String(el.clientWidth / 720)));
    const ro = new ResizeObserver(fit);
    els.forEach((el) => ro.observe(el));
    fit();
    return () => ro.disconnect();
  }, []);
  return null;
}
