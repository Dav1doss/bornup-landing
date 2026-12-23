import type { T } from "@/lib/i18n";
import ReviewsNav from "../ReviewsNav";
// Generated from the BornUp design canvas by tools/html2jsx.py, then edited by hand.
export default function Reviews({ t }: { t: T }) {
  return (
    <section className="sec" id="reviews" style={{ position: "relative", boxSizing: "border-box", width: "auto", margin: "0 12px", padding: "120px 84px", background: "#141a14", overflow: "hidden", isolation: "isolate", borderRadius: "64px" }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", zIndex: "-1", backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)", backgroundSize: "80px 80px", backgroundPosition: "39px 39px", WebkitMaskImage: "radial-gradient(60% 65% at 100% 30%, #000 0%, transparent 75%)", maskImage: "radial-gradient(60% 65% at 100% 30%, #000 0%, transparent 75%)", pointerEvents: "none" }}></div>
      <div aria-hidden="true" style={{ position: "absolute", zIndex: "-1", right: "-319px", top: "40px", width: "760px", height: "760px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(210,245,63,0.24), rgba(210,245,63,0.07) 55%, rgba(210,245,63,0))", pointerEvents: "none" }}></div>
      <div className="rev-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <h2 className="h2x" style={{ margin: "0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "68px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.035em", color: "#ffffff" }}>
            {t.rich("Добра робота.<0/><1>Міцні партнерства.</1>", [<br />, <span />])}
          </h2>
        </div>
        <div className="rev-nav" style={{ display: "flex", gap: "12px" }}>
          <button type="button" className="rb" data-dir="-1" aria-label={t("Попередній відгук")} style={{ width: "52px", height: "52px", padding: 0, background: "transparent", cursor: "pointer", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "1.5px solid rgba(255,255,255,.4)", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "20px", color: "#ffffff" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}><path d="m15 18-6-6 6-6" /></svg></button>
          <div className="rev-dots" aria-hidden="true">{[0, 1, 2, 3].map((i) => <span key={i} className={i ? undefined : "is-on"} />)}</div>
          <button type="button" className="rb" data-dir="1" aria-label={t("Наступний відгук")} style={{ width: "52px", height: "52px", padding: 0, background: "transparent", cursor: "pointer", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "1.5px solid rgba(255,255,255,.4)", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "20px", color: "#ffffff" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}><path d="m9 18 6-6-6-6" /></svg></button>
        </div>
      </div>
      <div className="rev-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", marginTop: "64px" }}>
        <figure className="rev-card" style={{ margin: "0", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "0", padding: "28px 30px", borderRadius: "24px", background: "linear-gradient(160deg, rgba(255,255,255,.10) 0%, rgba(255,255,255,.03) 100%)", border: "1px solid rgba(255,255,255,.14)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.14)", boxSizing: "border-box" }}>
          <div>
            <blockquote style={{ margin: "0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "17px", lineHeight: "27px", fontWeight: "600", letterSpacing: "-0.01em", color: "#ffffff" }}>
              {t("«Ми\u00a0готувалися чекати місяць. Перший клікабельний макет побачили наступного дня, а\u00a0сайт запустили за\u00a0три тижні.»")}
            </blockquote>
          </div>
          <figcaption style={{ display: "flex", alignItems: "center", gap: "14px", marginTop: "24px" }}>
            <span style={{ width: "48px", height: "48px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.1)", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "800", color: "#ffffff" }}>
              {t("ОК")}
            </span>
            <span>
              <b style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "700", color: "#ffffff" }}>
                {t("Олена К.")}
              </b>
              <span style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "14px", fontWeight: "500", color: "#b9bdb3" }}>
                CEO, Aroma
              </span>
            </span>
          </figcaption>
        </figure>
        <figure className="rev-card" style={{ margin: "0", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "0", padding: "28px 30px", borderRadius: "24px", background: "linear-gradient(160deg, rgba(255,255,255,.10) 0%, rgba(255,255,255,.03) 100%)", border: "1px solid rgba(255,255,255,.14)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.14)", boxSizing: "border-box" }}>
          <div>
            <blockquote style={{ margin: "0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "17px", lineHeight: "27px", fontWeight: "600", letterSpacing: "-0.01em", color: "#ffffff" }}>
              {t("«Команда не\u00a0просто намалювала екрани, а\u00a0розібралася в\u00a0процесах клініки. Онлайн-записів стало втричі більше.»")}
            </blockquote>
          </div>
          <figcaption style={{ display: "flex", alignItems: "center", gap: "14px", marginTop: "24px" }}>
            <span style={{ width: "48px", height: "48px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.1)", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "800", color: "#ffffff" }}>
              {t("АМ")}
            </span>
            <span>
              <b style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "700", color: "#ffffff" }}>
                {t("Андрій М.")}
              </b>
              <span style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "14px", fontWeight: "500", color: "#b9bdb3" }}>
                {t("Директор, Lumen Clinic")}
              </span>
            </span>
          </figcaption>
        </figure>
        <figure className="rev-card" style={{ margin: "0", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "0", padding: "28px 30px", borderRadius: "24px", background: "linear-gradient(160deg, rgba(255,255,255,.10) 0%, rgba(255,255,255,.03) 100%)", border: "1px solid rgba(255,255,255,.14)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.14)", boxSizing: "border-box" }}>
          <div>
            <blockquote style={{ margin: "0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "17px", lineHeight: "27px", fontWeight: "600", letterSpacing: "-0.01em", color: "#ffffff" }}>
              {t("«Дизайн і\u00a0код в\u00a0одних руках\u00a0— це\u00a0мінус тиждень на\u00a0кожній ітерації. Онбординг тепер проходять без\u00a0підтримки.»")}
            </blockquote>
          </div>
          <figcaption style={{ display: "flex", alignItems: "center", gap: "14px", marginTop: "24px" }}>
            <span style={{ width: "48px", height: "48px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.1)", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "800", color: "#ffffff" }}>
              {t("ІС")}
            </span>
            <span>
              <b style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "700", color: "#ffffff" }}>
                {t("Ірина С.")}
              </b>
              <span style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "14px", fontWeight: "500", color: "#b9bdb3" }}>
                Product Owner, Orbita CRM
              </span>
            </span>
          </figcaption>
        </figure>
        <figure className="rev-card" style={{ margin: "0", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "0", padding: "28px 30px", borderRadius: "24px", background: "linear-gradient(160deg, rgba(255,255,255,.10) 0%, rgba(255,255,255,.03) 100%)", border: "1px solid rgba(255,255,255,.14)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.14)", boxSizing: "border-box" }}>
          <div>
            <blockquote style={{ margin: "0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "17px", lineHeight: "27px", fontWeight: "600", letterSpacing: "-0.01em", color: "#ffffff" }}>
              {t("«Ціна заявки впала майже вдвічі. Нові офери тепер тестуємо за\u00a0кілька днів, а\u00a0не\u00a0тижнів.»")}
            </blockquote>
          </div>
          <figcaption style={{ display: "flex", alignItems: "center", gap: "14px", marginTop: "24px" }}>
            <span style={{ width: "48px", height: "48px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.1)", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "800", color: "#ffffff" }}>
              {t("МД")}
            </span>
            <span>
              <b style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "700", color: "#ffffff" }}>
                {t("Марія Д.")}
              </b>
              <span style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "14px", fontWeight: "500", color: "#b9bdb3" }}>
                {t("Маркетинг, Brightpath")}
              </span>
            </span>
          </figcaption>
        </figure>
      </div>
    <ReviewsNav />
    </section>
  );
}
