"use client";

import { useEffect } from "react";

/** Scales the fixed 1440px desktop layout to the window width (until a mobile layout exists). */
export default function FitWidth() {
  useEffect(() => {
    const fit = () => {
      const z = Math.min(1, window.innerWidth / 1440);
      document.documentElement.style.setProperty("--fit", String(z));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return null;
}
