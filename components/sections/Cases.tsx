import CaseLive from "../CaseLive";
import type { T } from "@/lib/i18n";
import CasesFit from "../CasesFit";
import CaseModal from "../CaseModal";
import CaseStories from "../CaseStories";
import { covers } from "../case-covers";
import { CASES } from "../cases-data";
// Generated from the BornUp design canvas by tools/html2jsx.py, then edited by hand.
export default function Cases({ t }: { t: T }) {
  const COVERS = covers(t);
  return (
    <section className="sec" id="cases" style={{ position: "relative", boxSizing: "border-box", width: "100%", padding: "320px 96px 96px", marginTop: "-200px", backgroundColor: "#ffffff", backgroundImage: "linear-gradient(to bottom, #f3efe9 0, #f3efe9 120px, #ffffff 320px)", borderRadius: "0 0 64px 64px", overflow: "hidden", isolation: "isolate", zIndex: "0", fontFamily: "'Montserrat', 'Onest', sans-serif" }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", zIndex: "-1", backgroundImage: "linear-gradient(rgba(18,22,17,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(18,22,17,.05) 1px, transparent 1px)", backgroundSize: "80px 80px", backgroundPosition: "39px 39px", WebkitMaskImage: "radial-gradient(70% 60% at 50% 200px, #000 20%, transparent 75%)", maskImage: "radial-gradient(70% 60% at 50% 200px, #000 20%, transparent 75%)" }}></div>
      <div aria-hidden="true" style={{ position: "absolute", zIndex: "-1", right: "-260px", top: "-104px", width: "760px", height: "620px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(210,245,63,.30), rgba(210,245,63,0))" }}></div>
      <div style={{ textAlign: "center" }}>
        <h2 className="h2x" style={{ margin: "0", fontSize: "68px", lineHeight: "1.05", fontWeight: "800", letterSpacing: "-0.035em", color: "#121611" }}>
          {t("Ідеї, втілені в\u00a0життя")}
        </h2>
        <p style={{ margin: "20px auto 0", maxWidth: "720px", fontSize: "19px", lineHeight: "29px", fontWeight: "500", color: "#55584f" }}>
          {t.rich("Чотири проєкти, чотири ніші: <0/><1>від мобільного застосунку до\u00a0лендінгу</1>.", [<br />, <b style={{ color: "#121611" }} />])}
        </p>
        {/* TODO: remove once David sends the real cases */}
        <div className="ph-pill-row"><span className="ph-pill">{t("Кейси 3–4 — заглушки, реальні надасть засновник")}</span></div>
      </div>
      {/* phones: stories instead of the rows below */}
      <CaseStories />
      {CASES.map((c, i) => {
        const vis = (
          <div className="cz-vis" data-case={c.slug} style={{ position: "relative", width: "720px", flex: "none" }}>
            {c.placeholder && <span className="ph-pill ph-pill--tag">{t("Заглушка")}</span>}
            <CaseLive slug={c.slug}>{COVERS[c.slug]}</CaseLive>
          </div>
        );
        return (
          <div key={c.slug} className="cz-row" style={{ display: "flex", gap: "56px", alignItems: "center", marginTop: i ? "72px" : "64px" }}>
            {i % 2 === 0 && vis}
            <div style={{ flex: "1", display: "flex", flexDirection: "column", justifyContent: "center", padding: "8px 8px" }}>
              <span style={{ display: "block", fontSize: "16px", fontWeight: "700", color: "#33362f" }}>{t(c.type)}</span>
              <h3 className="cz-h3" style={{ margin: "22px 0 0", fontSize: "44px", lineHeight: "1.02", fontWeight: "800", letterSpacing: "-0.04em", color: "#121611" }}>
                {c.name}
              </h3>
              <p className="cz-about" style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "26px", fontWeight: "600", color: "#55584f" }}>
                {t(c.about)}
              </p>
              <p style={{ margin: "14px 0 0", fontSize: "16.5px", lineHeight: "26px", fontWeight: "500", color: "#33362f" }}>
                <b style={{ color: "#121611" }}>{t(c.reqLabel ?? "Запит")}:</b> {t(c.req)}
              </p>
              <div style={{ marginTop: "18px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {c.chips.map((x) => (
                    <span key={x} style={{ display: "inline-flex", height: "30px", alignItems: "center", padding: "0 12px", borderRadius: "999px", background: "#fff", border: "1px solid #e6e2d8", color: "#33362f", fontSize: "12.5px", fontWeight: "600" }}>
                      {t(x)}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ marginTop: "28px" }}>
                <button type="button" className="cz-more" data-case={c.slug} aria-label={t("Детальніше про кейс {name}", { name: c.name })}>
                  <span className="cz-more__text">{t("Детальніше")}</span>
                  <span className="cz-more__dot" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                      <path d="M7 17L17 7" />
                      <path d="M8 7h9v9" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
            {i % 2 === 1 && vis}
          </div>
        );
      })}
    <CaseModal />
      <CasesFit />
      </section>
  );
}
