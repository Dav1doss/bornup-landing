import HeroCluster from "@/components/HeroCluster";
import type { T } from "@/lib/i18n";
const Star = ({ size = 14, fill = "#8DBF00" }: { size?: number; fill?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} aria-hidden="true" style={{ display: "block", flex: "none" }}>
    <path d="M12 0C12.9 7.6 16.4 11.1 24 12C16.4 12.9 12.9 16.4 12 24C11.1 16.4 7.6 12.9 0 12C7.6 11.1 11.1 7.6 12 0Z" />
  </svg>
);

const STATS: [string, string, string][] = [
  ["5+", "років", "досвіду"],
  ["50+", "реалізованих", "проєктів"],
  ["3 міс.", "підтримки після", "запуску в\u00a0ціні"],
  ["100%", "коду й\u00a0дизайну", "належать вам"],
];

export default function Hero({ t }: { t: T }) {
  return (
    <header id="top" className="hero">
      <img className="hero__bg" src="/img/hero-bg.webp" alt="" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__inner">
        <div className="hero__text">
          <h1 className="hero__title">
            <span className="hero__line">{t("Від ідеї")}</span>
            <span className="hero__line">{t("до\u00a0продукту,")}</span>
            <span className="hero__plate-wrap">
              <span className="hero__plate">{t("готового до зростання")}</span>
              <span className="hero__spark">
                <Star size={30} fill="#121611" />
              </span>
            </span>
          </h1>
          <p className="hero__lead">
            {t.rich("Поєднуємо <0>продуктове мислення</0>, <1>UI/UX-дизайн і\u00a0розробку</1>,<2/> щоб ваша ідея стала <3>продуктом, готовим до\u00a0запуску</3>.", [<b />, <b />, <br className="hero__br" />, <b />])}
          </p>
          <a href="#contact" className="hero__btn">
            <span>{t("Обговорити проєкт")}</span>
            <span className="hero__btn-dot" aria-hidden="true">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </span>
          </a>
        </div>

        <div className="hero__visual">
          <HeroCluster />
          <div className="hero__badge hero__badge--a hero-float">
            <span className="hero__badge-icon">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </span>
            <span className="hero__badge-text">
              <b>
                {t.rich("Безкоштовна <0>консультація</0>", [<span style={{ fontWeight: 600 }} />])}
              </b>
              <span>{t("20 хвилин, без зобовʼязань")}</span>
            </span>
          </div>
          <div className="hero__badge hero__badge--b hero-float is-late">
            <span className="hero__badge-icon">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 3l9 4.5-9 4.5-9-4.5z" />
                <path d="M3 12l9 4.5 9-4.5" />
                <path d="M3 16.5l9 4.5 9-4.5" />
              </svg>
            </span>
            <span className="hero__badge-text">
              <b>{t("Клікабельний прототип")}</b>
              <span>{t("всього за 24 години після консультації")}</span>
            </span>
          </div>
        </div>
      </div>

      <ul className="hero__stats">
        {STATS.map(([num, a, b], i) => [
          i > 0 && (
            <li key={`s${i}`} className="hero__stat-star" aria-hidden="true">
              <Star />
            </li>
          ),
          <li key={num} className="hero__stat">
            <span className="hero__stat-num">{t(num)}</span>
            <span className="hero__stat-label">
              {t(a)}
              <br />
              {t(b)}
            </span>
          </li>,
        ])}
      </ul>
      <div className="hero__fade" aria-hidden="true" />
    </header>
  );
}
