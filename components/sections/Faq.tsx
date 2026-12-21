// Generated from the BornUp design canvas by tools/html2jsx.py, then edited by hand.
import FaqList from "../FaqList";

export default function Faq() {
  return (
    <section className="sec" id="faq" style={{ position: "relative", boxSizing: "border-box", width: "100%", padding: "120px 96px", background: "#efebe3", overflow: "hidden", isolation: "isolate" }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", zIndex: "-1", backgroundImage: "linear-gradient(rgba(18,22,17,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(18,22,17,.07) 1px, transparent 1px)", backgroundSize: "80px 80px", backgroundPosition: "39px 39px", WebkitMaskImage: "radial-gradient(60% 65% at 0% 30%, #000 0%, transparent 75%)", maskImage: "radial-gradient(60% 65% at 0% 30%, #000 0%, transparent 75%)", pointerEvents: "none" }}></div>
      <div aria-hidden="true" style={{ position: "absolute", zIndex: "-1", left: "-294px", top: "80px", width: "700px", height: "700px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(210,245,63,0.38), rgba(210,245,63,0.13) 55%, rgba(210,245,63,0))", pointerEvents: "none" }}></div>
      <div className="faq-grid" style={{ display: "grid", gridTemplateColumns: "470px 1fr", gap: "72px", alignItems: "center" }}>
        <div>
          <h2 className="h2x" style={{ margin: "0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "68px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.035em", color: "#121611" }}>
            Часті запитання
          </h2>
          <div style={{ marginTop: "48px" }}>
            <div className="faq-aside" style={{ boxSizing: "border-box", padding: "36px", background: "rgba(255,255,255,.72)", border: "1px solid rgba(255,255,255,.95)", borderRadius: "24px", boxShadow: "0 18px 40px rgba(60,70,20,.07)", position: "sticky", top: "24px" }}>
              <span style={{ width: "52px", height: "52px", borderRadius: "16px", background: "#D2F53F", border: "1px solid #DCDFD3", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", color: "#121611" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                  <path d="M4 5h16v11H9l-5 4z" />
                </svg>
              </span>
              <h3 style={{ margin: "26px 0 10px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "24px", lineHeight: "1.25", fontWeight: "800", letterSpacing: "-0.025em", color: "#121611" }}>
                Не&nbsp;знайшли відповідь?
              </h3>
              <p style={{ margin: "0 0 28px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", lineHeight: "26px", fontWeight: "500", color: "#55584f" }}>
                Поставте питання на&nbsp;
                <b style={{ color: "#121611" }}>
                  безкоштовній консультації
                </b>
                &nbsp;— 20 хвилин, без зобовʼязань.
              </p>
              <a className="btn-pill" href="#contact" style={{ display: "inline-flex", alignItems: "center", gap: "16px", height: "52px", boxSizing: "border-box", padding: "0 6.5px 0 24px", borderRadius: "999px", textDecoration: "none", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "600", whiteSpace: "nowrap", background: "transparent", color: "#121611", border: "1.5px solid #121611" }}>
                <span>
                  Обговорити проєкт
                </span>
                <span aria-hidden="true" style={{ flex: "none", width: "36px", height: "36px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "#121611", color: "#ffffff" }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                    <path d="M7 17L17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
        <FaqList />
      </div>
    </section>
  );
}
