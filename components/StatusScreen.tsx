import type { T } from "@/lib/i18n";
import type { ReactNode } from "react";

const Arrow = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

export const QUICK_LINKS: [string, string][] = [
  ["/#services", "Послуги"],
  ["/#cases", "Кейси"],
  ["/#process", "Етапи роботи"],
  ["/#faq", "Запитання й відповіді"],
];

/** Dark plate with a big code made of type and 3D objects. Used by 404 and 500. */
export default function StatusScreen({
  t,
  code,
  title,
  text,
  actions,
  links = true,
}: {
  t: T;
  code: "404" | "500";
  title: ReactNode;
  text: ReactNode;
  actions: ReactNode;
  links?: boolean;
}) {
  return (
    <section className="st">
      <div className="st__grid" aria-hidden="true" />
      <div className="st__glow" aria-hidden="true" />
      <img className="st__deco st__deco--star hero-float" src="/img/star-s.webp" alt="" aria-hidden="true" />
      <img className="st__deco st__deco--cube hero-float is-late" src="/img/glass-cube-s.webp" alt="" aria-hidden="true" />

      <div className="st__body">
        <p className="st__code" aria-label={t("Помилка {code}", { code })}>
          <span aria-hidden="true">{code[0]}</span>
          <img src={code === "404" ? "/img/sphere-s.webp" : "/img/ivory-cube-s.webp"} alt="" aria-hidden="true" className="st__zero" />
          <span aria-hidden="true">{code[2]}</span>
        </p>
        <h1 className="st__title">{title}</h1>
        <p className="st__text">{text}</p>
        <div className="st__actions">{actions}</div>
        {links && (
          <nav className="st__links" aria-label={t("Корисні розділи")}>
            <span>{t("Можливо, ви шукали:")}</span>
            {QUICK_LINKS.map(([href, label]) => (
              <a key={href} href={t.href(href)} className="st__chip">
                {t(label)}
              </a>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}

const Home = () => (
  <svg className="only-phone" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 11L12 4l8.5 7" />
    <path d="M5.5 9.5V19a1 1 0 0 0 1 1H10v-5.5h4V20h3.5a1 1 0 0 0 1-1V9.5" />
  </svg>
);

export function PillLink({ href, children, tone = "lime" }: { href: string; children: ReactNode; tone?: "lime" | "ghost" }) {
  return (
    <a href={href} className={tone === "lime" ? "btn-lime-pill st__btn" : "st__ghost"}>
      <span>{children}</span>
      {tone === "lime" && (
        <span className="btn-dot" aria-hidden="true">
          {/^\/(ru|en|pl|de)?$/.test(href) && <Home />}
          <Arrow />
        </span>
      )}
    </a>
  );
}

export function PillButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="btn-lime-pill st__btn">
      <span>{children}</span>
      <span className="btn-dot" aria-hidden="true">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 11a8 8 0 1 0-2.3 5.7" />
          <path d="M20 4v7h-7" />
        </svg>
      </span>
    </button>
  );
}
