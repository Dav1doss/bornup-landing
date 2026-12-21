import { ICONS, TOOL_GROUPS } from "../tools-data";
import StackStick from "../StackStick";

const F = "'Montserrat', 'Onest', sans-serif";

function Logo({ icon }: { icon: string | null }) {
  if (icon === "chatgpt") {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
        <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
      </svg>
    );
  }
  if (!icon) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M4 19V5M4 19h16M8 15l4-4 3 3 5-6" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={ICONS[icon]} />
    </svg>
  );
}

/** «Стек»: the tools and technologies the studio works with, grouped. Sits between «Етапи» and «Відгуки». */
export default function Stack() {
  return (
    <section className="sec stack" id="stack" style={{ position: "relative", boxSizing: "border-box", width: "100%", padding: "120px 96px", fontFamily: F }}>
      <div className="stack__head">
        <h2 className="h2x" style={{ margin: 0, fontSize: "68px", lineHeight: 1.05, fontWeight: 800, letterSpacing: "-0.035em", color: "#121611" }}>
          Інструменти, які&nbsp;ми
          <br />
          використовуємо
        </h2>
        <div className="stack__side">
        <p className="stack__lead">
            Сучасний стек і&nbsp;AI прискорюють роботу, а&nbsp;за&nbsp;якість відповідають люди. Тому прототип&nbsp;— <b>за&nbsp;24&nbsp;години</b>, а&nbsp;код&nbsp;— без&nbsp;втрат дизайну. Ми постійно вдосконалюємо навички й&nbsp;вивчаємо нові інструменти, щоб бути в&nbsp;тренді та&nbsp;виконувати роботу якісно.
          </p>
          <a className="btn-dark stack__cta" href="#contact">
            <span>Обговорити проєкт</span>
            <span className="btn-dot" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                <path d="M7 17L17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </span>
          </a>
        </div>
      </div>
      <div className="stack__grid">
        {TOOL_GROUPS.map((g, i) => (
          <div key={g.id} className={`stack__card stack__card--${g.id}`} style={{ "--i": i } as React.CSSProperties}>
            <div className="stack__card-head">
              <h3>{g.title}</h3>
              <p>{g.text}</p>
            </div>
            <ul>
              {g.tools.map((t) => (
                <li key={t.name} style={{ "--brand": t.color } as React.CSSProperties}>
                  <Logo icon={t.icon} />
                  {t.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <StackStick />
    </section>
  );
}
