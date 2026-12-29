import type { T } from "@/lib/i18n";
// Generated from the BornUp design canvas by tools/html2jsx.py, then edited by hand.
import LeadForm from "../LeadForm";

export default function Start({ t }: { t: T }) {
  return (
    <section className="sec sec--start" id="start" style={{ position: "relative", boxSizing: "border-box", width: "100%", padding: "40px 96px 64px", paddingTop: "0px", paddingBottom: "64px" }}>
      <div className="start-plate" style={{ position: "relative", overflow: "hidden", display: "grid", gridTemplateColumns: "540px 600px", justifyContent: "center", gap: "72px", alignItems: "center", padding: "80px", borderRadius: "36px", background: "#141a14" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: "0", backgroundImage: "linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px)", backgroundSize: "80px 80px", backgroundPosition: "39px 39px" }}></div>
        <div aria-hidden="true" style={{ position: "absolute", right: "-180px", top: "-220px", width: "620px", height: "620px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(210,245,63,.30), rgba(210,245,63,0))" }}></div>
        <div aria-hidden="true" style={{ position: "absolute", left: "-160px", bottom: "-200px", width: "560px", height: "560px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(210,245,63,.28), rgba(210,245,63,0))" }}></div>
        <div className="start-text" style={{ position: "relative" }}>
          <h2 className="h2x" style={{ margin: "0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "68px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.035em", color: "#ffffff" }}>
            {t.rich("Розкажіть <0/>про <1/>вашу ідею", [<br className="not-phone" />, <br className="only-phone" />])}
          </h2>
          <p style={{ margin: "24px 0 0", maxWidth: "440px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "18px", lineHeight: "30px", fontWeight: "500", color: "#c9ccc4" }}>
            {t.rich("Перший крок\u00a0— <0>безкоштовна консультація</0>. Далі\u00a0— прототип, який можна прокликати <1/>вже наступного дня.", [<b style={{ color: "#ffffff" }} />, <br className="only-phone" />])}
          </p>
          <p style={{ margin: "40px 0 0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "13px", fontWeight: "600", letterSpacing: ".18em", textTransform: "uppercase", color: "#8d9188" }}>
            {t("Або напишіть")}
          </p>
          <a href="mailto:hello@bornup.com" className="flink clink" style={{ width: "fit-content", display: "flex", alignItems: "center", gap: "12px", marginTop: "14px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "600", color: "#ffffff", textDecoration: "none" }}>
            <span style={{ width: "40px", height: "40px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.08)", color: "#D2F53F" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D2F53F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </span>
            hello@bornup.com
          </a>
          <a href="https://t.me/bornup" className="flink clink" style={{ width: "fit-content", display: "flex", alignItems: "center", gap: "12px", marginTop: "14px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "600", color: "#ffffff", textDecoration: "none" }}>
            <span style={{ width: "40px", height: "40px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.08)", color: "#D2F53F" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D2F53F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                <path d="M21 3L10 14" />
                <path d="M21 3l-7 18-4-7-7-4z" />
              </svg>
            </span>
            Telegram @bornup
          </a>
          <a href="tel:+380000000000" className="flink clink" style={{ width: "fit-content", display: "flex", alignItems: "center", gap: "12px", marginTop: "14px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "600", color: "#ffffff", textDecoration: "none" }}>
            <span style={{ width: "40px", height: "40px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.08)", color: "#D2F53F" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D2F53F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block", flex: "none" }}>
                <path d="M4 5h16v11H9l-5 4z" />
              </svg>
            </span>
            <span className="not-phone">Viber / WhatsApp +380&nbsp;00&nbsp;000&nbsp;00&nbsp;00</span>
            <span className="only-phone">+380&nbsp;00&nbsp;000&nbsp;00&nbsp;00 <small>(Viber / WhatsApp)</small></span>
          </a>
        </div>
        <div style={{ position: "relative" }}>
          <div className="start-form" style={{ boxSizing: "border-box", padding: "44px", background: "linear-gradient(160deg, rgba(255,255,255,.13) 0%, rgba(255,255,255,.04) 100%)", border: "1px solid rgba(255,255,255,.16)", borderRadius: "28px", boxShadow: "inset 0 1px 0 rgba(255,255,255,.22), 0 30px 60px rgba(0,0,0,.35)", backdropFilter: "blur(22px)", WebkitBackdropFilter: "blur(22px)" }}>
            <h3 style={{ margin: "0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "30px", lineHeight: "1.2", fontWeight: "800", letterSpacing: "-0.03em", color: "#ffffff", textAlign: "center" }}>
              <span className="not-phone">{t("Хочете обговорити проєкт?")}</span>
              <span className="only-phone">{t("Записатися на консультацію")}</span>
            </h3>
            <p style={{ margin: "12px auto 28px", maxWidth: "512px", textWrap: "balance", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", lineHeight: "23px", fontWeight: "500", color: "#b9bdb3", textAlign: "center" }}>
              <span className="not-phone">{t("Заповніть форму\u00a0— і\u00a0ми звʼяжемося з\u00a0вами для обговорення деталей")}</span>
              <span className="only-phone">{t("Заповніть коротку форму\u00a0— і\u00a0ми звʼяжемося з\u00a0вами для обговорення!")}</span>
            </p>
            <LeadForm align="left" source="Секція «Розкажіть про вашу ідею»" />
          </div>
        </div>
      </div>
    </section>
  );
}
