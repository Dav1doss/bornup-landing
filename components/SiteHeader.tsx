"use client";

import { useT } from "@/components/LangProvider";
import LangSwitch, { LangLinks } from "@/components/LangSwitch";
import { useEffect, useState } from "react";

const LINKS: [string, string][] = [
  ["/#about", "Про нас"],
  ["/#services", "Послуги"],
  ["/#cases", "Кейси"],
  ["/#process", "Етапи"],
  ["/#reviews", "Відгуки"],
  ["/#faq", "FAQ"],
];

/** Phones have a shorter menu of their own. */
const PHONE_LINKS: [string, string][] = [
  ["/#services", "Послуги"],
  ["/#cases", "Кейси"],
  ["/#stack", "Технології"],
  ["/#start", "Контакти"],
];

const Arrow = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

/** Top bar pinned to the top of the window; turns into frosted glass once the page scrolls. */
export default function SiteHeader() {
  const t = useT();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuScrolled, setMenuScrolled] = useState(false); // the open menu itself is scrolled (short screens)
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
      setMenuScrolled(false);
    };
  }, [open]);

  return (
    <div className={`site-header${scrolled || open ? " is-scrolled" : ""}${open ? " is-open" : ""}${open && menuScrolled ? " is-menu-scrolled" : ""}`}>
      <div className="site-header__bar">
        <a href={t.href("/")} className="site-header__logo" aria-label={t("BornUp Studio — на головну")} onClick={() => setOpen(false)}>
          <img src={open ? "/img/logo-light.svg" : "/img/logo.svg"} alt="BornUp Studio" />
        </a>
        <nav className="site-header__nav" aria-label={t("Основне меню")}>
          {LINKS.map(([href, label]) => (
            <a key={href} href={t.href(href)} className={`nav-link${active === href ? " is-active" : ""}`} aria-current={active === href ? "true" : undefined}>
              {t(label)}
            </a>
          ))}
        </nav>
        <div className="site-header__right">
          <LangSwitch />
          <a href="#contact" className="site-header__cta">
            <span className="site-header__cta-full">{t("Обговорити проєкт")}</span>
            <span className="site-header__cta-short">{t("Консультація")}</span>
            <span className="site-header__cta-dot" aria-hidden="true">
              <Arrow />
            </span>
          </a>
        </div>
        <button
          type="button"
          className="site-header__burger"
          aria-label={open ? t("Закрити меню") : t("Відкрити меню")}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
      <div id="mobile-menu" className="site-header__menu" hidden={!open} onScroll={(e) => setMenuScrolled(e.currentTarget.scrollTop > 4)} onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
        <LangLinks className="lang-row" />
        <nav className="site-header__menu-card" aria-label={t("Мобільне меню")}>
          {[LINKS, PHONE_LINKS].map((links, k) =>
            links.map(([href, label], i) => (
              <a key={`${k}${href}`} href={t.href(href)} onClick={() => setOpen(false)} className={`${k ? "only-phone" : "not-phone"}${active === href ? " is-active" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                {t(label)}
              </a>
            )),
          )}
        </nav>
        <div className="site-header__menu-info">
          <p className="site-header__menu-label">{t("Пишіть нам:")}</p>
          <a className="site-header__menu-mail" href="mailto:hello@bornup.com">hello@bornup.com</a>
          <div className="site-header__menu-msg">
            <a href="https://t.me/bornup">
              <span className="mm-ico mm-ico--tg" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="#fff"><path d="M21.4 4.3L2.9 11.5c-1.1.4-1.1 1.2-.2 1.5l4.7 1.5 1.8 5.5c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.8-1.4-1.5z" /></svg>
              </span>
              @bornup
            </a>
            <a href="tel:+380000000000">
              <span className="mm-ico mm-ico--vb" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
              </span>
              Viber / WhatsApp
            </a>
          </div>
          <div className="site-header__menu-soc">
            <a href="#" aria-label="Telegram" className="not-phone"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M21.4 4.3L2.9 11.5c-1.1.4-1.1 1.2-.2 1.5l4.7 1.5 1.8 5.5c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.8-1.4-1.5z" /></svg></a>
            <a href="https://www.instagram.com/bornup.studio/" target="_blank" rel="noopener" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg></a>
            <a href="#" aria-label="Dribbble"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="9.2" /><path d="M8.4 3.6c3.4 4.4 5.7 9.8 6.8 16.6" /><path d="M2.9 10.4c5.9.4 11.4-1 15.6-4.4" /><path d="M5.4 18.6c2.8-4.1 7.3-5.9 15.4-4.4" /></svg></a>
            <a href="https://www.behance.net/happymanboom" target="_blank" rel="noopener" aria-label="Behance"><span>Bē</span></a>
          </div>
          <p className="site-header__menu-copy">© 2026 BornUp Studio</p>
        </div>
        <a href="#contact" className="site-header__menu-cta" onClick={() => setOpen(false)}>
          <span>{t("Обговорити проєкт")}</span>
          <span className="site-header__cta-dot" aria-hidden="true">
            <Arrow size={16} />
          </span>
        </a>
      </div>
    </div>
  );
}
