import type { T } from "@/lib/i18n";
// Generated from the BornUp design canvas by tools/html2jsx.py, then edited by hand.
export default function CtaCases({ t }: { t: T }) {
  return (
    <section className="sec" id="cta-cases" style={{ position: "relative", boxSizing: "border-box", width: "100%", padding: "120px 96px" }}>
      <div className="cta-plate" style={{ position: "relative", overflow: "hidden", borderRadius: "36px", background: "radial-gradient(120% 140% at 100% 0%, #26301f 0%, #141a14 55%)", padding: "72px 80px", display: "grid", gridTemplateColumns: "1fr 360px", gap: "48px", alignItems: "center" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: "0", backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)", backgroundSize: "80px 80px", backgroundPosition: "39px 39px", WebkitMaskImage: "linear-gradient(90deg, rgba(0,0,0,.25), #000)", maskImage: "linear-gradient(90deg, rgba(0,0,0,.25), #000)" }}></div>
        <div aria-hidden="true" style={{ position: "absolute", right: "-140px", top: "-200px", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(210,245,63,.32), rgba(210,245,63,0))" }}></div>
        <div aria-hidden="true" style={{ position: "absolute", left: "-200px", bottom: "-260px", width: "520px", height: "520px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(210,245,63,.16), rgba(210,245,63,0))" }}></div>
        <div style={{ position: "relative" }}>
          <h2 className="h2x" style={{ margin: "0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "68px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.035em", color: "#ffffff" }}>
            {t.rich("Хочете такий<0/>самий <1>результат?</1>", [<br />, <span style={{ color: "#D2F53F" }} />])}
          </h2>
          <p style={{ margin: "24px 0 0", maxWidth: "560px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "18px", lineHeight: "30px", fontWeight: "500", color: "#c9ccc4" }}>
            {t.rich("На\u00a0<0>безкоштовній консультації</0> розберемо вашу задачу й\u00a0покажемо, як\u00a0досягти результату саме <1/>у\u00a0вашій ніші.", [<b style={{ color: "#ffffff" }} />, <br className="only-phone" />])}
          </p>
          <div className="cta-row" style={{ display: "flex", alignItems: "center", gap: "24px", marginTop: "36px" }}>
            <a className="btn-xl is-lime" href="#contact" style={{ display: "inline-flex", alignItems: "center", gap: "16px", height: "68px", boxSizing: "border-box", padding: "0 9.0px 0 34px", borderRadius: "999px", textDecoration: "none", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "21px", fontWeight: "600", whiteSpace: "nowrap", background: "#D2F53F", color: "#121611" }}>
              <span>
                {t("Обговорити проєкт")}
              </span>
              <span aria-hidden="true" style={{ flex: "none", width: "50px", height: "50px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "#121611", color: "#ffffff" }}>
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                  <path d="M7 17L17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </span>
            </a>
            <span style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", lineHeight: "22px", fontWeight: "500", color: "#a9ada2" }}>
              {t.rich("20 хвилин, без зобовʼязань.<0/>Прототип\u00a0— <1>за\u00a024\u00a0години</1>.", [<br />, <b style={{ color: "#ffffff", fontWeight: 700 }} />])}
            </span>
          </div>
        </div>
        <div className="cta-art" aria-hidden="true" style={{ position: "relative", height: "300px" }}>
          <img loading="lazy" decoding="async" className="cta-drift" src="/img/glass-cube-s.webp" alt="" style={{ "--r": "8deg", position: "absolute", left: "70px", top: "10px", width: "210px", height: "auto", transform: "rotate(8deg)", filter: "drop-shadow(0 30px 40px rgba(0,0,0,.45))" }} />
          <img loading="lazy" decoding="async" className="cta-drift d2" src="/img/star-s.webp" alt="" style={{ "--r": "-12deg", position: "absolute", left: "10px", top: "170px", width: "96px", height: "auto", transform: "rotate(-12deg)", filter: "drop-shadow(0 16px 22px rgba(120,160,10,.35))" }} />
          <img loading="lazy" decoding="async" className="cta-drift d3" src="/img/sphere-s.webp" alt="" style={{ "--r": "0deg", position: "absolute", right: "0", bottom: "0", width: "110px", height: "auto", filter: "drop-shadow(0 18px 26px rgba(0,0,0,.4))" }} />
        </div>
      </div>
    </section>
  );
}
