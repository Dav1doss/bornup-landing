"use client";

import { useT } from "@/components/LangProvider";
import { useEffect, useRef, useState } from "react";

/** Phones: the contents of a legal page as a bar that stays under the header, shows the current section and opens into the full list. */
export default function LegalToc({ items }: { items: { id: string; title: string }[] }) {
  const t = useT();
  const ref = useRef<HTMLDetailsElement>(null);
  const [cur, setCur] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      let c = 0;
      items.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= 180) c = i;
      });
      // the last section may be too short to reach the top
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) c = items.length - 1;
      setCur(c);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onDown = (e: PointerEvent) => {
      if (ref.current?.open && !ref.current.contains(e.target as Node)) ref.current.open = false;
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerdown", onDown);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [items]);

  const num = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <details className="toc" ref={ref}>
      <summary aria-label={t("Зміст сторінки, зараз: {title}", { title: `${num(cur)} ${items[cur].title}` })}>
        <span className="toc-label">{t("Зміст")}</span>
        <span className="toc-cur">
          <b>{num(cur)}</b>
          {items[cur].title}
        </span>
        <span className="toc-count">{cur + 1}/{items.length}</span>
        <span className="toc-chev" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
        </span>
      </summary>
      <nav aria-label={t("Зміст")}>
        {items.map((s, i) => (
          <a key={s.id} href={`#${s.id}`} aria-current={i === cur ? "location" : undefined} onClick={() => ref.current && (ref.current.open = false)}>
            <span aria-hidden="true">{i === cur ? "" : num(i)}</span>
            {s.title}
          </a>
        ))}
      </nav>
    </details>
  );
}
