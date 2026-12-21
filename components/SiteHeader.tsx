"use client";

import { useEffect, useState } from "react";

const LINKS: [string, string][] = [
  ["/#about", "Про нас"],
  ["/#services", "Послуги"],
  ["/#cases", "Кейси"],
  ["/#process", "Етапи"],
  ["/#reviews", "Відгуки"],
  ["/#faq", "FAQ"],
];

const Arrow = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

/** Top bar pinned to the top of the window; turns into frosted glass once the page scrolls. */
export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const y = window.innerHeight * 0.35;
      let cur = "";
      for (const [href] of LINKS) {
        const el = document.querySelector(href.slice(1));
        if (el && el.getBoundingClientRect().top <= y) cur = href;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1200 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    // The menu covers the whole screen, so the page under it must not scroll.
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className={`site-header${scrolled || open ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="site-header__bar">
        <a href="/#top" className="site-header__logo" aria-label="BornUp — на головну" onClick={() => setOpen(false)}>
          <img src="/img/logo.svg" alt="BornUp" />
        </a>
        <nav className="site-header__nav" aria-label="Основне меню">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className={`nav-link${active === href ? " is-active" : ""}`} aria-current={active === href ? "true" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="site-header__cta">
          <span>Обговорити проєкт</span>
          <span className="site-header__cta-dot" aria-hidden="true">
            <Arrow />
          </span>
        </a>
        <button
          type="button"
          className="site-header__burger"
          aria-label={open ? "Закрити меню" : "Відкрити меню"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
      <div id="mobile-menu" className="site-header__menu" hidden={!open}>
        <nav aria-label="Мобільне меню">
          {LINKS.map(([href, label], i) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className={active === href ? "is-active" : undefined} style={{ "--i": i } as React.CSSProperties}>
              <span className="site-header__menu-num">{String(i + 1).padStart(2, "0")}</span>
              {label}
            </a>
          ))}
        </nav>
        <div className="site-header__menu-foot">
          <a href="#contact" className="site-header__menu-cta" onClick={() => setOpen(false)}>
            <span>Обговорити проєкт</span>
            <span className="site-header__cta-dot site-header__cta-dot--lime" aria-hidden="true">
              <Arrow size={16} />
            </span>
          </a>
          <div className="site-header__menu-contacts">
            <a href="mailto:hello@bornup.com">hello@bornup.com</a>
            <a href="https://t.me/bornup">Telegram @bornup</a>
          </div>
        </div>
      </div>
    </div>
  );
}
