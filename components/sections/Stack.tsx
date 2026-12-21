import { ICONS, TOOL_GROUPS } from "../tools-data";

const F = "'Montserrat', 'Onest', sans-serif";

function Logo({ icon }: { icon: string | null }) {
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
          Інструменти,
          <br />
          з&nbsp;якими ми працюємо
        </h2>
        <p className="stack__lead">
          Сучасний стек і&nbsp;AI прискорюють роботу, а&nbsp;за&nbsp;якість відповідають люди. Тому прототип&nbsp;— <b>за&nbsp;24&nbsp;години</b>, а&nbsp;код&nbsp;— без&nbsp;втрат дизайну.
        </p>
      </div>
      <div className="stack__grid">
        {TOOL_GROUPS.map((g) => (
          <div key={g.id} className={`stack__card stack__card--${g.id}`}>
            <h3>{g.title}</h3>
            <p>{g.text}</p>
            <ul>
              {g.tools.map((t) => (
                <li key={t.name}>
                  <Logo icon={t.icon} />
                  {t.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
