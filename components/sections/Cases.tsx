import type { T } from "@/lib/i18n";
import CasesFit from "../CasesFit";
import CaseModal from "../CaseModal";
import CaseStories from "../CaseStories";
import { covers } from "../case-covers";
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
          {t.rich("Чотири проєкти, чотири ніші\u00a0— і\u00a0в\u00a0кожному <0/><1>вимірюваний результат</1> для\u00a0бізнесу.", [<br />, <b style={{ color: "#121611" }} />])}
        </p>
        {/* TODO: remove once David sends the real cases */}
        <div className="ph-pill-row"><span className="ph-pill">{t("Заглушки · реальні кейси надасть засновник")}</span></div>
      </div>
      {/* phones: stories instead of the rows below */}
      <CaseStories />
      <div className="cz-row" style={{ display: "flex", gap: "56px", alignItems: "center", marginTop: "64px" }}>
        <div className="cz-vis" data-case="aroma" style={{ position: "relative", width: "720px", flex: "none" }}>
          <span className="ph-pill ph-pill--tag">{t("Заглушка")}</span>
          {COVERS.aroma}
        </div>
        <div style={{ flex: "1", display: "flex", flexDirection: "column", justifyContent: "center", padding: "8px 8px", fontFamily: "'Montserrat', 'Onest', sans-serif" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span style={{ display: "block" }}>
              <span style={{ display: "block", fontSize: "16px", fontWeight: "700", color: "#33362f" }}>
                {t("Інтернет-магазин")}
              </span>
            </span>
          </div>
          <h3 className="cz-h3" style={{ margin: "22px 0 0", fontSize: "44px", lineHeight: "1.02", fontWeight: "800", letterSpacing: "-0.04em", color: "#121611" }}>
            Aroma
          </h3>
          <p className="cz-about" style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "26px", fontWeight: "600", color: "#55584f" }}>
            {t("Обсмажування й доставка спешелті\u2011кави")}
          </p>
          <p style={{ margin: "14px 0 0", fontSize: "16.5px", lineHeight: "26px", fontWeight: "500", color: "#33362f" }}>
            {t.rich("<0>Запит:</0> Продавали лише через Instagram — потрібен був магазин із підпискою на зерно.", [<b style={{ color: "#121611" }} />])}
          </p>
          <div style={{ marginTop: "18px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <span style={{ display: "inline-flex", height: "30px", alignItems: "center", padding: "0 12px", borderRadius: "999px", background: "#fff", border: "1px solid #e6e2d8", color: "#33362f", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600" }}>
                {t("Каталог")}
              </span>
              <span style={{ display: "inline-flex", height: "30px", alignItems: "center", padding: "0 12px", borderRadius: "999px", background: "#fff", border: "1px solid #e6e2d8", color: "#33362f", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600" }}>
                {t("Кошик в 1 крок")}
              </span>
              <span style={{ display: "inline-flex", height: "30px", alignItems: "center", padding: "0 12px", borderRadius: "999px", background: "#fff", border: "1px solid #e6e2d8", color: "#33362f", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600" }}>
                {t("Підписка")}
              </span>
              <span style={{ display: "inline-flex", height: "30px", alignItems: "center", padding: "0 12px", borderRadius: "999px", background: "#fff", border: "1px solid #e6e2d8", color: "#33362f", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600" }}>
                {t("Аналітика")}
              </span>
            </div>
          </div>
          <div style={{ marginTop: "28px" }}>
            <button type="button" className="cz-more" data-case="aroma" aria-label={t("Детальніше про кейс Aroma")}>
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
      </div>
      <div className="cz-row" style={{ display: "flex", gap: "56px", alignItems: "center", marginTop: "72px" }}>
        <div style={{ flex: "1", display: "flex", flexDirection: "column", justifyContent: "center", padding: "8px 8px", fontFamily: "'Montserrat', 'Onest', sans-serif" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span style={{ display: "block" }}>
              <span style={{ display: "block", fontSize: "16px", fontWeight: "700", color: "#33362f" }}>
                {t("Корпоративний сайт")}
              </span>
            </span>
          </div>
          <h3 className="cz-h3" style={{ margin: "22px 0 0", fontSize: "44px", lineHeight: "1.02", fontWeight: "800", letterSpacing: "-0.04em", color: "#121611" }}>
            Lumen Clinic
          </h3>
          <p className="cz-about" style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "26px", fontWeight: "600", color: "#55584f" }}>
            {t("Мережа приватних медичних клінік")}
          </p>
          <p style={{ margin: "14px 0 0", fontSize: "16.5px", lineHeight: "26px", fontWeight: "500", color: "#33362f" }}>
            {t.rich("<0>Запит:</0> Пацієнти записувались лише телефоном — адміністратори не встигали.", [<b style={{ color: "#121611" }} />])}
          </p>
          <div style={{ marginTop: "18px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <span style={{ display: "inline-flex", height: "30px", alignItems: "center", padding: "0 12px", borderRadius: "999px", background: "#fff", border: "1px solid #e6e2d8", color: "#33362f", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600" }}>
                {t("Онлайн-запис")}
              </span>
              <span style={{ display: "inline-flex", height: "30px", alignItems: "center", padding: "0 12px", borderRadius: "999px", background: "#fff", border: "1px solid #e6e2d8", color: "#33362f", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600" }}>
                {t("Розклад лікарів")}
              </span>
              <span style={{ display: "inline-flex", height: "30px", alignItems: "center", padding: "0 12px", borderRadius: "999px", background: "#fff", border: "1px solid #e6e2d8", color: "#33362f", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600" }}>
                {t("Блог")}
              </span>
              <span style={{ display: "inline-flex", height: "30px", alignItems: "center", padding: "0 12px", borderRadius: "999px", background: "#fff", border: "1px solid #e6e2d8", color: "#33362f", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600" }}>
                SEO
              </span>
            </div>
          </div>
          <div style={{ marginTop: "28px" }}>
            <button type="button" className="cz-more" data-case="lumen" aria-label={t("Детальніше про кейс Lumen Clinic")}>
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
        <div className="cz-vis" data-case="lumen" style={{ position: "relative", width: "720px", flex: "none" }}>
          <span className="ph-pill ph-pill--tag">{t("Заглушка")}</span>
          {COVERS.lumen}
        </div>
      </div>
      <div className="cz-row" style={{ display: "flex", gap: "56px", alignItems: "center", marginTop: "72px" }}>
        <div className="cz-vis" data-case="orbita" style={{ position: "relative", width: "720px", flex: "none" }}>
          <span className="ph-pill ph-pill--tag">{t("Заглушка")}</span>
          {COVERS.orbita}
        </div>
        <div style={{ flex: "1", display: "flex", flexDirection: "column", justifyContent: "center", padding: "8px 8px", fontFamily: "'Montserrat', 'Onest', sans-serif" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span style={{ display: "block" }}>
              <span style={{ display: "block", fontSize: "16px", fontWeight: "700", color: "#33362f" }}>
                SaaS
              </span>
            </span>
          </div>
          <h3 className="cz-h3" style={{ margin: "22px 0 0", fontSize: "44px", lineHeight: "1.02", fontWeight: "800", letterSpacing: "-0.04em", color: "#121611" }}>
            Orbita CRM
          </h3>
          <p className="cz-about" style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "26px", fontWeight: "600", color: "#55584f" }}>
            {t("CRM для малого бізнесу")}
          </p>
          <p style={{ margin: "14px 0 0", fontSize: "16.5px", lineHeight: "26px", fontWeight: "500", color: "#33362f" }}>
            {t.rich("<0>Запит:</0> Користувачі кидали тріал на онбордингу, підтримка тонула в питаннях.", [<b style={{ color: "#121611" }} />])}
          </p>
          <div style={{ marginTop: "18px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <span style={{ display: "inline-flex", height: "30px", alignItems: "center", padding: "0 12px", borderRadius: "999px", background: "#fff", border: "1px solid #e6e2d8", color: "#33362f", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600" }}>
                {t("UX-аудит")}
              </span>
              <span style={{ display: "inline-flex", height: "30px", alignItems: "center", padding: "0 12px", borderRadius: "999px", background: "#fff", border: "1px solid #e6e2d8", color: "#33362f", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600" }}>
                {t("Онбординг")}
              </span>
              <span style={{ display: "inline-flex", height: "30px", alignItems: "center", padding: "0 12px", borderRadius: "999px", background: "#fff", border: "1px solid #e6e2d8", color: "#33362f", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600" }}>
                {t("Кабінет")}
              </span>
              <span style={{ display: "inline-flex", height: "30px", alignItems: "center", padding: "0 12px", borderRadius: "999px", background: "#fff", border: "1px solid #e6e2d8", color: "#33362f", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600" }}>
                {t("Дизайн-система")}
              </span>
            </div>
          </div>
          <div style={{ marginTop: "28px" }}>
            <button type="button" className="cz-more" data-case="orbita" aria-label={t("Детальніше про кейс Orbita CRM")}>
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
      </div>
      <div className="cz-row" style={{ display: "flex", gap: "56px", alignItems: "center", marginTop: "72px" }}>
        <div style={{ flex: "1", display: "flex", flexDirection: "column", justifyContent: "center", padding: "8px 8px", fontFamily: "'Montserrat', 'Onest', sans-serif" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span style={{ display: "block" }}>
              <span style={{ display: "block", fontSize: "16px", fontWeight: "700", color: "#33362f" }}>
                {t("Лендінг")}
              </span>
            </span>
          </div>
          <h3 className="cz-h3" style={{ margin: "22px 0 0", fontSize: "44px", lineHeight: "1.02", fontWeight: "800", letterSpacing: "-0.04em", color: "#121611" }}>
            Brightpath
          </h3>
          <p className="cz-about" style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "26px", fontWeight: "600", color: "#55584f" }}>
            {t("Онлайн-школа англійської для IT-фахівців")}
          </p>
          <p style={{ margin: "14px 0 0", fontSize: "16.5px", lineHeight: "26px", fontWeight: "500", color: "#33362f" }}>
            {t.rich("<0>Запит:</0> Реклама приводила дорогі ліди — треба було знизити ціну заявки.", [<b style={{ color: "#121611" }} />])}
          </p>
          <div style={{ marginTop: "18px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <span style={{ display: "inline-flex", height: "30px", alignItems: "center", padding: "0 12px", borderRadius: "999px", background: "#fff", border: "1px solid #e6e2d8", color: "#33362f", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600" }}>
                {t("Лендінг")}
              </span>
              <span style={{ display: "inline-flex", height: "30px", alignItems: "center", padding: "0 12px", borderRadius: "999px", background: "#fff", border: "1px solid #e6e2d8", color: "#33362f", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600" }}>
                {t("4 офери")}
              </span>
              <span style={{ display: "inline-flex", height: "30px", alignItems: "center", padding: "0 12px", borderRadius: "999px", background: "#fff", border: "1px solid #e6e2d8", color: "#33362f", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600" }}>
                {t("A/B-тести")}
              </span>
              <span style={{ display: "inline-flex", height: "30px", alignItems: "center", padding: "0 12px", borderRadius: "999px", background: "#fff", border: "1px solid #e6e2d8", color: "#33362f", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600" }}>
                {t("Аналітика")}
              </span>
            </div>
          </div>
          <div style={{ marginTop: "28px" }}>
            <button type="button" className="cz-more" data-case="brightpath" aria-label={t("Детальніше про кейс Brightpath")}>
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
        <div className="cz-vis" data-case="brightpath" style={{ position: "relative", width: "720px", flex: "none" }}>
          <span className="ph-pill ph-pill--tag">{t("Заглушка")}</span>
          {COVERS.brightpath}
        </div>
      </div>
    <CaseModal />
      <CasesFit />
      </section>
  );
}
