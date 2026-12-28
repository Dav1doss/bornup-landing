import type { T } from "@/lib/i18n";
// Generated from the BornUp design canvas by tools/html2jsx.py, then edited by hand.
export default function Footer({ t }: { t: T }) {
  return (
    <footer className="sec foot" style={{ position: "relative", overflow: "hidden", boxSizing: "border-box", width: "100%", padding: "96px 96px 40px", background: "#141a14" }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", backgroundImage: "linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)", backgroundSize: "80px 80px", backgroundPosition: "39px 39px", WebkitMaskImage: "linear-gradient(180deg, #000 0%, rgba(0,0,0,.2) 100%)", maskImage: "linear-gradient(180deg, #000 0%, rgba(0,0,0,.2) 100%)" }}></div>
      <div aria-hidden="true" style={{ position: "absolute", right: "-180px", top: "-220px", width: "620px", height: "620px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(210,245,63,.22), rgba(210,245,63,0))" }}></div>
      <div className="foot-grid" style={{ position: "relative", display: "grid", gridTemplateColumns: "1.4fr 0.9fr 0.9fr 1.1fr", gap: "48px", paddingBottom: "64px", borderBottom: "1px solid rgba(255,255,255,.12)" }}>
        <div>
          <a href={t.href("/")} className="foot-logo" aria-label={t("BornUp Studio — на головну")} style={{ display: "block", width: "200px", maxWidth: "100%" }}>
            <img loading="lazy" src="/img/logo-light.svg" alt="BornUp Studio" style={{ display: "block", width: "100%", height: "auto" }} />
          </a>
          <p style={{ margin: "24px 0 0", maxWidth: "320px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", lineHeight: "26px", fontWeight: "500", color: "#b9bdb3" }}>
            {t.rich("Цифрова продуктова студія: <0/>від ідеї до\u00a0продукту, готового до\u00a0зростання.", [<br className="only-phone" />])}
          </p>
        </div>
        <div>
          <p style={{ margin: "0 0 18px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "13px", fontWeight: "700", letterSpacing: ".16em", textTransform: "uppercase", color: "#7d8278" }}>
            {t("Розділи")}
          </p>
          <a href={t.href("/#about")} className="flink" style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "14px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "500", color: "#ffffff", textDecoration: "none" }}>
            {t.rich("<0/>Про нас", [<span className="fdot" aria-hidden="true" style={{ width: "4px", height: "4px", borderRadius: "1px", background: "#6b7066", flex: "none", transition: "background .2s, transform .2s" }} />])}
          </a>
          <a href={t.href("/#services")} className="flink" style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "14px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "500", color: "#ffffff", textDecoration: "none" }}>
            {t.rich("<0/>Послуги", [<span className="fdot" aria-hidden="true" style={{ width: "4px", height: "4px", borderRadius: "1px", background: "#6b7066", flex: "none", transition: "background .2s, transform .2s" }} />])}
          </a>
          <a href={t.href("/#cases")} className="flink" style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "14px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "500", color: "#ffffff", textDecoration: "none" }}>
            {t.rich("<0/>Кейси", [<span className="fdot" aria-hidden="true" style={{ width: "4px", height: "4px", borderRadius: "1px", background: "#6b7066", flex: "none", transition: "background .2s, transform .2s" }} />])}
          </a>
          <a href={t.href("/#process")} className="flink" style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "14px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "500", color: "#ffffff", textDecoration: "none" }}>
            {t.rich("<0/>Етапи", [<span className="fdot" aria-hidden="true" style={{ width: "4px", height: "4px", borderRadius: "1px", background: "#6b7066", flex: "none", transition: "background .2s, transform .2s" }} />])}
          </a>
        </div>
        <div>
          <p style={{ margin: "0 0 18px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "13px", fontWeight: "700", letterSpacing: ".16em", textTransform: "uppercase", color: "#7d8278" }}>
            {t("Компанія")}
          </p>
          <a href={t.href("/#reviews")} className="flink" style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "14px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "500", color: "#ffffff", textDecoration: "none" }}>
            {t.rich("<0/>Відгуки", [<span className="fdot" aria-hidden="true" style={{ width: "4px", height: "4px", borderRadius: "1px", background: "#6b7066", flex: "none", transition: "background .2s, transform .2s" }} />])}
          </a>
          <a href={t.href("/#faq")} className="flink" style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "14px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "500", color: "#ffffff", textDecoration: "none" }}>
            <span className="fdot" aria-hidden="true" style={{ width: "4px", height: "4px", borderRadius: "1px", background: "#6b7066", flex: "none", transition: "background .2s, transform .2s" }}></span>
            FAQ
          </a>
          <a href={t.href("/#start")} className="flink" style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "14px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "500", color: "#ffffff", textDecoration: "none" }}>
            {t.rich("<0/>Контакти", [<span className="fdot" aria-hidden="true" style={{ width: "4px", height: "4px", borderRadius: "1px", background: "#6b7066", flex: "none", transition: "background .2s, transform .2s" }} />])}
          </a>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <p style={{ margin: "0 0 18px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "13px", fontWeight: "700", letterSpacing: ".16em", textTransform: "uppercase", color: "#7d8278" }}>
            {t("Соцмережі")}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 52px)", gap: "12px", marginTop: "4px" }}>
            <a className="fsoc" href="#" aria-label="Telegram" title="Telegram" style={{ width: "52px", height: "52px", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.14)", color: "#ffffff", textDecoration: "none", boxSizing: "border-box" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ display: "block" }}>
                <path d="M21.4 4.3L2.9 11.5c-1.1.4-1.1 1.2-.2 1.5l4.7 1.5 1.8 5.5c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.8-1.4-1.5zM8.6 13.9l9.8-6.2c.5-.3.9-.1.5.2l-8.1 7.3-.3 3.4z" />
              </svg>
            </a>
            <a className="fsoc" href="https://www.instagram.com/bornup.studio/" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram" style={{ width: "52px", height: "52px", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.14)", color: "#ffffff", textDecoration: "none", boxSizing: "border-box" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" style={{ display: "block" }}>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a className="fsoc" href="#" aria-label="Dribbble" title="Dribbble" style={{ width: "52px", height: "52px", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.14)", color: "#ffffff", textDecoration: "none", boxSizing: "border-box" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" style={{ display: "block" }}>
                <circle cx="12" cy="12" r="9.2" />
                <path d="M8.4 3.6c3.4 4.4 5.7 9.8 6.8 16.6" />
                <path d="M2.9 10.4c5.9.4 11.4-1 15.6-4.4" />
                <path d="M5.2 18.5c3.4-4.6 8.7-6.5 15.9-4.9" />
              </svg>
            </a>
            <a className="fsoc" href="https://www.behance.net/happymanboom" target="_blank" rel="noopener" aria-label="Behance" title="Behance" style={{ width: "52px", height: "52px", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.14)", color: "#ffffff", textDecoration: "none", boxSizing: "border-box" }}>
              <span aria-hidden="true" style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "17px", fontWeight: "800", letterSpacing: "-0.04em", lineHeight: "1" }}>
                Bē
              </span>
            </a>
          </div>
          <a className="btn-lime" href="#contact" style={{ display: "inline-flex", alignItems: "center", gap: "18px", height: "60px", marginTop: "72px", alignSelf: "flex-start", boxSizing: "border-box", padding: "0 8px 0 28px", borderRadius: "999px", textDecoration: "none", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "17px", fontWeight: "700", whiteSpace: "nowrap", background: "#D2F53F", color: "#121611" }}>
            <span>
              {t("Обговорити проєкт")}
            </span>
            <span aria-hidden="true" style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "#121611", color: "#ffffff" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                <path d="M7 17L17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </span>
          </a>
        </div>
      </div>
      <div className="foot-bottom" style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "28px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "14px", fontWeight: "500", color: "#7d8278" }}>
        <span className="foot-copy" style={{ display: "flex", gap: "40px" }}>
          <span>
            {t("© 2026 BornUp Studio. Усі права захищено.")}
          </span>
          <span>
            Born to Grow · Built to Win
          </span>
        </span>
        <span className="foot-legal" style={{ display: "flex", flexWrap: "wrap", gap: "12px 28px" }}>
          <a href={t.href("/privacy")} style={{ color: "#8d9188", textDecoration: "none" }}>
            {t("Політика конфіденційності")}
          </a>
          <a href={t.href("/oferta")} style={{ color: "#8d9188", textDecoration: "none" }}>
            {t("Публічна оферта")}
          </a>
          <a href={t.href("/rekvizyty")} style={{ color: "#8d9188", textDecoration: "none" }}>
            {t("Реквізити")}
          </a>
        </span>
      </div>
    </footer>
  );
}
