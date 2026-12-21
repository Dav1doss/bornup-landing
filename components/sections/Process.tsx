// Generated from the BornUp design canvas by tools/html2jsx.py, then edited by hand.
import ProcessStages, { ProcessScroll } from "../process/ProcessStages";

export default function Process() {
  return (
    <section className="sec" id="process" style={{ position: "relative", boxSizing: "border-box", width: "100%", padding: "64px 96px 120px", background: "#ffffff", borderRadius: "64px", overflow: "clip", isolation: "isolate" }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", zIndex: "-1", backgroundImage: "linear-gradient(rgba(18,22,17,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(18,22,17,.07) 1px, transparent 1px)", backgroundSize: "80px 80px", backgroundPosition: "39px 39px", WebkitMaskImage: "radial-gradient(60% 65% at 0% 30%, #000 0%, transparent 75%)", maskImage: "radial-gradient(60% 65% at 0% 30%, #000 0%, transparent 75%)", pointerEvents: "none" }}></div>
      <ProcessScroll>
      <div className="proc-grid" style={{ display: "grid", gridTemplateColumns: "440px 1fr", gap: "56px", alignItems: "start" }}>
        <div>
          <h2 className="h2x" style={{ margin: "0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "68px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.035em", color: "#121611" }}>
            Від думки
            <br />
            до&nbsp;пікселя
          </h2>
          <p style={{ margin: "22px 0 0", maxWidth: "560px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "18px", lineHeight: "30px", fontWeight: "500", color: "#33362f" }}>
            Клікабельний прототип&nbsp;— уже на&nbsp;другому етапі: ви&nbsp;бачите продукт щеще&nbsp;до&nbsp;початку розробки.nbsp;доще&nbsp;до&nbsp;початку розробки.nbsp;початкуще&nbsp;до&nbsp;початку розробки.nbsp;розробки.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "18px", marginTop: "36px" }}>
            <a className="btn-xl" href="#contact" style={{ display: "inline-flex", alignItems: "center", gap: "16px", height: "68px", boxSizing: "border-box", padding: "0 9.0px 0 34px", borderRadius: "999px", textDecoration: "none", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "21px", fontWeight: "600", whiteSpace: "nowrap", background: "#141a14", color: "#ffffff" }}>
              <span>
                Обговорити проєкт
              </span>
              <span aria-hidden="true" style={{ flex: "none", width: "50px", height: "50px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "#D2F53F", color: "#121611" }}>
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                  <path d="M7 17L17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </span>
            </a>
          </div>
          <div className="proc-art" style={{ position: "relative", height: "170px", marginTop: "36px" }}>
            <img className="levitate" src="/img/glass-cube.webp" alt="" aria-hidden="true" style={{ position: "absolute", height: "auto", pointerEvents: "none", left: "10px", top: "0", width: "140px", transform: "rotate(-8deg)" }} />
            <img className="levitate is-late" src="/img/star.webp" alt="" aria-hidden="true" style={{ position: "absolute", height: "auto", pointerEvents: "none", left: "150px", top: "78px", width: "74px", transform: "rotate(14deg)" }} />
          </div>
        </div>
        <ProcessStages />
      </div>
      </ProcessScroll>
    </section>
  );
}
