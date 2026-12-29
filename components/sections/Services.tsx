import type { T } from "@/lib/i18n";
import SvcFit from "../SvcFit";
// Generated from the BornUp design canvas by tools/html2jsx.py, then edited by hand.
export default function Services({ t }: { t: T }) {
  return (
    <section className="sec ax-sec" id="services" style={{ margin: "120px 12px 0", position: "relative", boxSizing: "border-box", width: "auto", padding: "0 84px 120px", backgroundColor: "#141a14", paddingTop: "120px", borderRadius: "64px", backgroundImage: "none", overflow: "hidden", isolation: "isolate", zIndex: "1" }}>
      <div aria-hidden="true" style={{ position: "absolute", zIndex: "-1", left: "-300px", bottom: "-200px", width: "720px", height: "720px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(210,245,63,.18), rgba(210,245,63,0))", pointerEvents: "none" }}></div>
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", zIndex: "-1", backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)", backgroundSize: "80px 80px", backgroundPosition: "39px 39px", WebkitMaskImage: "radial-gradient(60% 65% at 100% 30%, #000 0%, transparent 75%)", maskImage: "radial-gradient(60% 65% at 100% 30%, #000 0%, transparent 75%)", pointerEvents: "none" }}></div>
      <h2 className="h2x" style={{ margin: "0 auto", maxWidth: "1000px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "68px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.035em", color: "#ffffff", textAlign: "center" }}>
        {t("Наші послуги")}
      </h2>
      <p className="lead-lg" style={{ margin: "24px auto 0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "22px", lineHeight: "30px", fontWeight: "500", color: "#c9ccc4", textAlign: "center" }}>
        {t.rich("Проєктуємо інтерфейси й\u00a0<0>втілюємо їх\u00a0у\u00a0робочий код</0> —<1/> <2>без\u00a0передачі <3/>між підрядниками</2>.", [<b style={{ color: "#ffffff", fontWeight: "700" }} />, <br />, <b style={{ color: "#ffffff", fontWeight: "700" }} />, <br className="only-phone" />])}
      </p>
      <div className="svc-grid" style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: "20px", marginTop: "64px" }}>
        <div className="svc-card svc-span7" style={{ gridColumn: "span 7", gridRow: "span 2", position: "relative", overflow: "hidden", borderRadius: "28px", background: "radial-gradient(120% 80% at 100% 0%, #26301f 0%, #141a14 55%)", border: "1px solid rgba(210,245,63,.28)", boxShadow: "0 1px 0 rgba(255,255,255,.10) inset, 0 0 60px rgba(210,245,63,.10), 0 24px 48px rgba(0,0,0,.35)", display: "flex", flexDirection: "column" }}>
          <a href="#contact" className="svc-link" data-topic="landing" data-service={t("Лендінг або\u00a0сайт")} aria-label={t("Лендінги — обговорити проєкт")}></a>
          <div style={{ padding: "28px 30px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span aria-hidden="true"></span>
              <span aria-hidden="true" className="svc-arrow" style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "#D2F53F", color: "#121611" }}>
                <svg fill="none" height="17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" style={{ display: "block" }} viewBox="0 0 24 24" width="17">
                  <path d="M7 17L17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </span>
            </div>
            <h3 className="svc-h3-lg" style={{ margin: "16px 0 8px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "38px", lineHeight: "1.08", fontWeight: "800", letterSpacing: "-0.035em", color: "#ffffff" }}>
              {t("Лендінги")}
            </h3>
            <p style={{ margin: "0", maxWidth: "460px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "17px", lineHeight: "27px", fontWeight: "500", color: "#c9ccc4" }}>
              {t.rich("Односторінкові сайти <0>під\u00a0рекламу й\u00a0запуск продукту</0>: від макета до\u00a0публікації.", [<b style={{ fontWeight: "700", color: "#ffffff" }} />])}
            </p>
            <div className="svc-chips-wide" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "16px", width: "493px" }}>
              <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.08)", color: "#e6e8df", border: "1px solid rgba(255,255,255,.14)" }}>
                {t("Структура й\u00a0тексти під\u00a0заявки")}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.08)", color: "#e6e8df", border: "1px solid rgba(255,255,255,.14)" }}>
                {t("Дизайн і\u00a0адаптивна верстка")}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.08)", color: "#e6e8df", border: "1px solid rgba(255,255,255,.14)" }}>
                {t("Форми, CRM та\u00a0аналітика")}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.08)", color: "#e6e8df", border: "1px solid rgba(255,255,255,.14)" }}>
                {t("A/B-тести офера")}
              </span>
            </div>
            <div className="svc-mq" aria-hidden="true">
              {[[t("Структура й\u00a0тексти під\u00a0заявки"), t("Дизайн і\u00a0адаптивна верстка")], [t("Форми, CRM та\u00a0аналітика"), t("A/B-тести офера")]].map((row, i) => (
                <div key={i}>{[...row, ...row, ...row, ...row].map((t, k) => <span key={k}>{t}</span>)}</div>
              ))}
            </div>
          </div>
          <div className="svc-ill" style={{ position: "relative", flex: "1", minHeight: "200px", margin: "22px 16px 16px", borderRadius: "20px", background: "radial-gradient(120% 90% at 50% 120%, rgba(210,245,63,.10), rgba(210,245,63,0) 60%), linear-gradient(180deg, #1c231a 0%, #10150f 100%)", overflow: "hidden", border: "1px solid rgba(255,255,255,.08)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.07), inset 0 -30px 60px rgba(0,0,0,.25)" }}>
            <div style={{ position: "absolute", inset: "0", backgroundImage: "linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)", backgroundSize: "40px 40px", backgroundPosition: "19px 19px", WebkitMaskImage: "radial-gradient(75% 85% at 45% 55%, #000 25%, transparent 85%)", maskImage: "radial-gradient(75% 85% at 45% 55%, #000 25%, transparent 85%)" }}></div>
            <div style={{ position: "absolute", left: "50%", bottom: "-70px", width: "640px", height: "260px", transform: "translateX(-50%)", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(210,245,63,.34), rgba(210,245,63,0))" }}></div>
            <div aria-hidden="true" style={{ position: "absolute", left: "-80px", top: "-90px", width: "320px", height: "240px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(210,245,63,.14), rgba(210,245,63,0))", pointerEvents: "none" }}></div>
            <div style={{ position: "absolute", borderRadius: "12px", overflow: "hidden", background: "#ffffff", border: "1px solid rgba(18,22,17,.08)", boxShadow: "0 24px 48px rgba(20,26,20,.18)", left: "26px", right: "120px", top: "56px", bottom: "-14px", "--d": "0s" }} className="ax-win">
              <div style={{ display: "flex", alignItems: "center", gap: "5px", height: "24px", padding: "0 10px", background: "#f6f4ef", borderBottom: "1px solid rgba(18,22,17,.06)" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e5c1b8" }}></span>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e8d7a4" }}></span>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#c6dcae" }}></span>
                <span style={{ marginLeft: "10px", height: "16px", padding: "0 10px", borderRadius: "8px", background: "#ffffff", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "9px", lineHeight: "16px", color: "#8b8e85" }}>
                  brand.example
                </span>
              </div>
              <div style={{ position: "relative", height: "calc(100% - 25px)" }}>
                <div style={{ position: "absolute", inset: "0", background: "linear-gradient(135deg, #f3efe9 0%, #e9eedb 100%)" }}></div>
                <div style={{ position: "absolute", inset: "0", backgroundImage: "linear-gradient(rgba(18,22,17,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(18,22,17,.06) 1px, transparent 1px)", backgroundSize: "28px 28px" }}></div>
                <div style={{ position: "relative", padding: "18px 22px" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", "--d": ".35s" }} className="ax-text">
                    <span style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "11px", fontWeight: "800", color: "#121611" }}>
                      Brand
                      <span style={{ color: "#8DBF00" }}>
                        .
                      </span>
                    </span>
                    <span style={{ display: "flex", gap: "10px" }}>
                      <span style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "8px", fontWeight: "600", color: "#55584f" }}>
                        {t("Продукт")}
                      </span>
                      <span style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "8px", fontWeight: "600", color: "#55584f" }}>
                        {t("Ціни")}
                      </span>
                      <span style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "8px", fontWeight: "600", color: "#55584f" }}>
                        {t("Відгуки")}
                      </span>
                    </span>
                    <span style={{ height: "18px", padding: "0 9px", borderRadius: "9px", background: "#121611", color: "#fff", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "8px", fontWeight: "700", lineHeight: "18px" }}>
                      {t("Спробувати")}
                    </span>
                  </div>
                  <div style={{ marginTop: "26px", maxWidth: "58%" }}>
                    <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "21px", lineHeight: "1.15", fontWeight: "800", color: "#121611", letterSpacing: "-0.02em", "--d": ".45s" }} className="ax-text">
                      {t("Запускаємо продукт,")}
                    </span>
                    <span style={{ display: "inline-block", marginTop: "3px", padding: "1px 10px 3px 8px", background: "#D2F53F", clipPath: "polygon(3% 0,100% 0,97% 100%,0 100%)", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "21px", fontStyle: "italic", fontWeight: "800", color: "#121611", "--d": ".6s" }} className="ax-plate">
                      {t("який продає")}
                    </span>
                    <div style={{ marginTop: "12px" }}>
                      <div style={{ width: "86%", height: "5px", borderRadius: "2.5px", background: "rgba(18,22,17,.10)", "--d": "0.75s" }} className="ax-line"></div>
                      <div style={{ width: "64%", height: "5px", borderRadius: "2.5px", background: "rgba(18,22,17,.10)", marginTop: "6px", "--d": "0.85s" }} className="ax-line"></div>
                    </div>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginTop: "14px", height: "26px", padding: "0 4px 0 12px", borderRadius: "13px", background: "#121611", color: "#fff", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "9px", fontWeight: "700", "--d": ".95s" }} className="ax-btn ax-cta">
                      {t.rich("Залишити заявку<0/>", [<span style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#D2F53F", display: "inline-block" }} />])}
                    </span>
                  </div>
                </div>
                <img loading="lazy" decoding="async" alt="" aria-hidden="true" src="/img/star-s.webp" style={{ position: "absolute", height: "auto", pointerEvents: "none", right: "12%", top: "34%", width: "78px", transform: "rotate(14deg)", filter: "drop-shadow(0 14px 18px rgba(120,160,10,.35))", "--d": "1.2s" }} className="ax-3d" />
              </div>
            </div>
            <div style={{ position: "absolute", borderRadius: "26px", padding: "6px", background: "#141a14", boxShadow: "0 26px 50px rgba(0,0,0,.35)", right: "26px", bottom: "-20px", width: "140px", height: "250px", "--d": ".3s", "--tx": "70px", "--rot": "12deg" }} className="ax-phone">
              <div style={{ position: "relative", height: "100%", borderRadius: "20px", overflow: "hidden", background: "#ffffff" }}>
                <div style={{ position: "absolute", left: "50%", top: "6px", width: "40px", height: "10px", borderRadius: "6px", background: "#141a14", transform: "translateX(-50%)", zIndex: "2" }}></div>
                <div style={{ padding: "26px 12px 12px" }}>
                  <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "13px", lineHeight: "1.15", fontWeight: "800", color: "#121611", letterSpacing: "-0.02em", "--d": ".7s" }} className="ax-text">
                    {t("Заявка")}
                  </span>
                  <span style={{ display: "block", marginTop: "4px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "8px", color: "#8b8e85", "--d": ".75s" }} className="ax-text">
                    {t("Відповімо за\u00a015 хв")}
                  </span>
                  <div style={{ height: "22px", marginTop: "8px", borderRadius: "7px", background: "#f3f1ec", border: "1px solid #e7e3da", padding: "0 8px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "8px", lineHeight: "22px", color: "#9a9d94", "--d": ".85s" }} className="ax-field ax-field1">
                    {t("Імʼя")}
                  </div>
                  <div style={{ height: "22px", marginTop: "8px", borderRadius: "7px", background: "#f3f1ec", border: "1px solid #e7e3da", padding: "0 8px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "8px", lineHeight: "22px", color: "#9a9d94", "--d": ".95s" }} className="ax-field ax-field2">
                    {t("Телефон")}
                  </div>
                  <div style={{ height: "24px", marginTop: "10px", borderRadius: "12px", background: "#D2F53F", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "8.5px", fontWeight: "800", lineHeight: "24px", textAlign: "center", color: "#121611", "--d": "1.05s" }} className="ax-btn ax-send">
                    {t("Надіслати")}
                  </div>
                </div>
              </div>
            </div>
            <div style={{ position: "absolute", zIndex: "6", display: "flex", alignItems: "center", gap: "8px", padding: "7px 12px 7px 7px", borderRadius: "14px", background: "rgba(255,255,255,.14)", border: "1px solid rgba(255,255,255,.22)", boxShadow: "0 14px 30px rgba(20,26,20,.18)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", fontFamily: "'Montserrat', 'Onest', sans-serif", right: "26px", top: "24px", "--d": "1.35s" }} className="ax-badge ax-lead">
              <span style={{ width: "26px", height: "26px", borderRadius: "9px", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg fill="#121611" height="13" viewBox="0 0 24 24" width="13">
                  <path d="M12 0C12.9 7.6 16.4 11.1 24 12C16.4 12.9 12.9 16.4 12 24C11.1 16.4 7.6 12.9 0 12C7.6 11.1 11.1 7.6 12 0Z" />
                </svg>
              </span>
              <span>
                <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12px", lineHeight: "1.15", fontWeight: "800", color: "#ffffff", letterSpacing: "-0.02em" }}>
                  {t("Нова заявка")}
                </span>
                <span style={{ display: "block", fontSize: "10px", fontWeight: "500", color: "#c9ccc4" }}>
                  {t("щойно · з\u00a0реклами")}
                </span>
              </span>
            </div>
          </div>
        </div>
        <div className="svc-card svc-span5" style={{ gridColumn: "span 5", gridRow: "span 1", position: "relative", overflow: "hidden", borderRadius: "28px", background: "linear-gradient(160deg, rgba(255,255,255,.09) 0%, rgba(255,255,255,.03) 100%)", border: "1px solid rgba(255,255,255,.12)", boxShadow: "0 1px 0 rgba(255,255,255,.10) inset, 0 24px 48px rgba(0,0,0,.30)", backdropFilter: "blur(12px)", display: "flex", flexDirection: "column" }}>
          <a href="#contact" className="svc-link" data-topic="corporate" data-service={t("Лендінг або\u00a0сайт")} aria-label={t("Корпоративні сайти — обговорити проєкт")}></a>
          <div style={{ padding: "28px 30px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span aria-hidden="true"></span>
              <span aria-hidden="true" className="svc-arrow" style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "#D2F53F", color: "#121611" }}>
                <svg fill="none" height="17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" style={{ display: "block" }} viewBox="0 0 24 24" width="17">
                  <path d="M7 17L17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </span>
            </div>
            <h3 style={{ margin: "16px 0 8px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "28px", lineHeight: "1.08", fontWeight: "800", letterSpacing: "-0.035em", color: "#ffffff" }}>
              {t("Корпоративні сайти")}
            </h3>
            <p className="svc-corp-p" style={{ margin: "0", maxWidth: "460px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15.5px", lineHeight: "24px", fontWeight: "500", color: "#b9bdb3" }}>
              {t.rich("Сайти компаній із\u00a0CMS, <0/>блогом і\u00a0SEO-основою, <1>які легко вести самостійно</1>.", [<br className="only-phone" />, <b style={{ fontWeight: "700", color: "#ffffff" }} />])}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "16px" }}>
              <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.08)", color: "#e6e8df", border: "1px solid rgba(255,255,255,.14)" }}>
                {t("Адмінпанель")}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.08)", color: "#e6e8df", border: "1px solid rgba(255,255,255,.14)" }}>
                SEO
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.08)", color: "#e6e8df", border: "1px solid rgba(255,255,255,.14)" }}>
                UA / EN
              </span>
            </div>
          </div>
          <div className="svc-ill" style={{ position: "relative", flex: "1", minHeight: "110px", margin: "22px 16px 0", borderRadius: "20px 20px 0 0", background: "linear-gradient(180deg, rgba(255,255,255,.07), rgba(255,255,255,.02))", border: "1px solid rgba(255,255,255,.06)", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: "0", backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)", backgroundSize: "28px 28px" }}></div>
            <div style={{ position: "absolute", borderRadius: "12px", overflow: "hidden", background: "#ffffff", border: "1px solid rgba(18,22,17,.08)", boxShadow: "0 24px 48px rgba(20,26,20,.18)", left: "44px", right: "44px", top: "20px", bottom: "-16px", "--d": ".15s" }} className="ax-win">
              <div style={{ display: "flex", alignItems: "center", gap: "5px", height: "24px", padding: "0 10px", background: "#f6f4ef", borderBottom: "1px solid rgba(18,22,17,.06)" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e5c1b8" }}></span>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e8d7a4" }}></span>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#c6dcae" }}></span>
                <span style={{ marginLeft: "10px", height: "16px", padding: "0 10px", borderRadius: "8px", background: "#ffffff", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "9px", lineHeight: "16px", color: "#8b8e85" }}>
                  company.example
                </span>
              </div>
              <div style={{ position: "relative", height: "calc(100% - 25px)" }}>
                <div style={{ padding: "12px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", "--d": ".45s" }} className="ax-text">
                    <span style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "10px", fontWeight: "800", color: "#121611" }}>
                      Company
                    </span>
                    <span style={{ display: "flex", gap: "9px" }}>
                      <span style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "7.5px", fontWeight: "600", color: "#55584f" }}>
                        {t("Про нас")}
                      </span>
                      <span style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "7.5px", fontWeight: "600", color: "#55584f" }}>
                        {t("Послуги")}
                      </span>
                      <span style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "7.5px", fontWeight: "600", color: "#55584f" }}>
                        {t("Блог")}
                      </span>
                      <span style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "7.5px", fontWeight: "600", color: "#55584f" }}>
                        {t("Контакти")}
                      </span>
                    </span>
                  </div>
                  <div style={{ marginTop: "12px", height: "54px", borderRadius: "10px", background: "linear-gradient(120deg, #E6E8DF, #f3efe9)", padding: "10px 12px", boxSizing: "border-box", "--d": ".55s" }} className="ax-block">
                    <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "11px", lineHeight: "1.15", fontWeight: "800", color: "#121611", letterSpacing: "-0.02em" }}>
                      {t("Надійний партнер для\u00a0бізнесу")}
                    </span>
                    <div style={{ width: "50%", height: "4px", borderRadius: "2.0px", background: "rgba(18,22,17,.10)", marginTop: "7px" }}></div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "7px", marginTop: "8px" }}>
                    <div style={{ height: "38px", borderRadius: "8px", background: "#ffffff", border: "1px solid #ece8df", "--d": "0.70s" }} className="ax-tile"></div>
                    <div style={{ height: "38px", borderRadius: "8px", background: "#f6f4ef", border: "1px solid #ece8df", "--d": "0.80s" }} className="ax-tile"></div>
                    <div style={{ height: "38px", borderRadius: "8px", background: "#ffffff", border: "1px solid #ece8df", "--d": "0.90s" }} className="ax-tile"></div>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ position: "absolute", zIndex: "6", display: "flex", alignItems: "center", gap: "8px", padding: "5px", borderRadius: "14px", background: "rgba(255,255,255,.82)", border: "1px solid rgba(255,255,255,.95)", boxShadow: "0 14px 30px rgba(20,26,20,.18)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", fontFamily: "'Montserrat', 'Onest', sans-serif", right: "22px", top: "16px", "--d": "1.0s" }} className="ax-badge">
              <span style={{ display: "flex", gap: "2px", padding: "2px", borderRadius: "9px", background: "#efece5" }}>
                <span style={{ padding: "3px 8px", borderRadius: "7px", background: "#121611", color: "#fff", fontSize: "10px", fontWeight: "800" }} className="ax-ua">
                  UA
                </span>
                <span style={{ padding: "3px 8px", fontSize: "10px", fontWeight: "700", color: "#55584f" }} className="ax-en">
                  EN
                </span>
              </span>
            </div>
            <div style={{ position: "absolute", zIndex: "6", display: "flex", alignItems: "center", gap: "8px", padding: "7px 12px 7px 7px", borderRadius: "14px", background: "rgba(255,255,255,.82)", border: "1px solid rgba(255,255,255,.95)", boxShadow: "0 14px 30px rgba(20,26,20,.18)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", fontFamily: "'Montserrat', 'Onest', sans-serif", left: "20px", bottom: "16px", "--d": "1.3s" }} className="ax-badge ax-toast">
              <span style={{ width: "24px", height: "24px", borderRadius: "8px", background: "#E6E8DF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" fill="none" height="12" stroke="#121611" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" style={{ display: "block", flex: "none" }} viewBox="0 0 24 24" width="12">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              </span>
              <span style={{ fontSize: "11px", fontWeight: "700", color: "#121611" }}>
                {t("Зміни збережено в\u00a0CMS")}
              </span>
            </div>
          </div>
        </div>
        <div className="svc-card svc-span5" style={{ gridColumn: "span 5", gridRow: "span 1", position: "relative", overflow: "hidden", borderRadius: "28px", background: "linear-gradient(160deg, #DDF85E 0%, #D2F53F 60%, #c4ea2c 100%)", border: "1px solid rgba(255,255,255,.55)", boxShadow: "0 1px 0 rgba(255,255,255,.6) inset, 0 0 60px rgba(210,245,63,.25), 0 24px 48px rgba(0,0,0,.30)", display: "flex", flexDirection: "column" }}>
          <a href="#contact" className="svc-link" data-topic="webapp" data-service={"UI/UX"} aria-label={t("UI/UX для вебсервісів — обговорити проєкт")}></a>
          <div style={{ padding: "28px 30px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span aria-hidden="true"></span>
              <span aria-hidden="true" className="svc-arrow" style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "#121611", color: "#ffffff" }}>
                <svg fill="none" height="17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" style={{ display: "block" }} viewBox="0 0 24 24" width="17">
                  <path d="M7 17L17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </span>
            </div>
            <h3 style={{ margin: "16px 0 8px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "28px", lineHeight: "1.08", fontWeight: "800", letterSpacing: "-0.035em", color: "#121611" }}>
              {t("UI/UX для\u00a0вебсервісів")}
            </h3>
            <p style={{ margin: "0", maxWidth: "340px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15.5px", lineHeight: "24px", fontWeight: "500", color: "#2a2f22" }}>
              {t.rich("Проєктуємо кабінети, <0/>дашборди й\u00a0складні форми та\u00a0<1>втілюємо їх\u00a0у\u00a0код</1>.", [<br className="only-phone" />, <b style={{ fontWeight: "700", color: "#121611" }} />])}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "16px" }}>
              <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(18,22,17,.08)", color: "#121611" }}>
                SaaS
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(18,22,17,.08)", color: "#121611" }}>
                CRM
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(18,22,17,.08)", color: "#121611" }}>
                {t("дашборди")}
              </span>
            </div>
          </div>
          <div className="svc-ill" style={{ position: "relative", flex: "1", minHeight: "110px", margin: "22px 16px 0", borderRadius: "20px 20px 0 0", background: "rgba(255,255,255,.45)", overflow: "hidden" }}>
            <div style={{ position: "absolute", borderRadius: "12px", overflow: "hidden", background: "#ffffff", border: "1px solid rgba(18,22,17,.08)", boxShadow: "0 24px 48px rgba(20,26,20,.18)", left: "34px", right: "34px", top: "18px", bottom: "-16px", "--d": ".25s" }} className="ax-win">
              <div style={{ display: "flex", alignItems: "center", gap: "5px", height: "24px", padding: "0 10px", background: "#f6f4ef", borderBottom: "1px solid rgba(18,22,17,.06)" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e5c1b8" }}></span>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e8d7a4" }}></span>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#c6dcae" }}></span>
                <span style={{ marginLeft: "10px", height: "16px", padding: "0 10px", borderRadius: "8px", background: "#ffffff", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "9px", lineHeight: "16px", color: "#8b8e85" }}>
                  app.example/dashboard
                </span>
              </div>
              <div style={{ position: "relative", height: "calc(100% - 25px)" }}>
                <div style={{ position: "absolute", inset: "0", display: "grid", gridTemplateColumns: "74px 1fr" }}>
                  <div style={{ borderRight: "1px solid #efece5", padding: "12px 10px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "8px", "--d": "0.55s" }} className="ax-row">
                      <span style={{ width: "8px", height: "8px", borderRadius: "3px", background: "#D2F53F" }}></span>
                      <div style={{ width: "70%", height: "4px", borderRadius: "2.0px", background: "rgba(18,22,17,.10)" }}></div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "8px", "--d": "0.63s" }} className="ax-row">
                      <span style={{ width: "8px", height: "8px", borderRadius: "3px", background: "#e4e1d8" }}></span>
                      <div style={{ width: "70%", height: "4px", borderRadius: "2.0px", background: "rgba(18,22,17,.10)" }}></div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "8px", "--d": "0.71s" }} className="ax-row">
                      <span style={{ width: "8px", height: "8px", borderRadius: "3px", background: "#e4e1d8" }}></span>
                      <div style={{ width: "70%", height: "4px", borderRadius: "2.0px", background: "rgba(18,22,17,.10)" }}></div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "8px", "--d": "0.79s" }} className="ax-row">
                      <span style={{ width: "8px", height: "8px", borderRadius: "3px", background: "#e4e1d8" }}></span>
                      <div style={{ width: "70%", height: "4px", borderRadius: "2.0px", background: "rgba(18,22,17,.10)" }}></div>
                    </div>
                  </div>
                  <div style={{ position: "relative", padding: "10px 12px" }}>
                    <div style={{ display: "flex", gap: "7px" }}>
                      <div style={{ flex: "1", borderRadius: "8px", background: "#f6f4ef", padding: "7px 9px", "--d": "0.70s" }} className="ax-tile">
                        <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "7.5px", color: "#8b8e85" }}>
                          {t("Клієнти")}
                        </span>
                        <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "13px", fontWeight: "800", color: "#121611", letterSpacing: "-0.02em" }} className="ax-num">
                          1 248
                        </span>
                      </div>
                      <div style={{ flex: "1", borderRadius: "8px", background: "#f6f4ef", padding: "7px 9px", "--d": "0.80s" }} className="ax-tile">
                        <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "7.5px", color: "#8b8e85" }}>
                          {t("Угоди")}
                        </span>
                        <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "13px", fontWeight: "800", color: "#121611", letterSpacing: "-0.02em" }} className="ax-num">
                          86
                        </span>
                      </div>
                      <div style={{ flex: "1", borderRadius: "8px", background: "#f6f4ef", padding: "7px 9px", "--d": "0.90s" }} className="ax-tile">
                        <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "7.5px", color: "#8b8e85" }}>
                          {t("Задачі")}
                        </span>
                        <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "13px", fontWeight: "800", color: "#121611", letterSpacing: "-0.02em" }} className="ax-num">
                          24
                        </span>
                      </div>
                    </div>
                    <svg preserveAspectRatio="none" style={{ position: "absolute", left: "0", right: "0", bottom: "0", width: "100%", height: "62%", "--d": "1.0s" }} viewBox="0 0 210 80" className="ax-chart">
                      <defs>
                        <linearGradient id="ga" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0" stopColor="#D2F53F" stopOpacity=".75" />
                          <stop offset="1" stopColor="#D2F53F" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d="M0 62 L30 54 L60 58 L90 40 L120 44 L150 26 L180 30 L210 12 L210 80 L0 80 Z" fill="url(#ga)" className="ax-area" style={{ "--d": "1.3s" }} />
                      <path d="M0 62 L30 54 L60 58 L90 40 L120 44 L150 26 L180 30 L210 12" fill="none" stroke="#121611" strokeWidth="1.6" vectorEffect="non-scaling-stroke" className="ax-stroke" style={{ "--d": "1.0s" }} pathLength="1" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <img loading="lazy" decoding="async" alt="" aria-hidden="true" src="/img/glass-cube-s.webp" style={{ position: "absolute", height: "auto", pointerEvents: "none", right: "8px", top: "-4px", width: "74px", transform: "rotate(10deg)", filter: "drop-shadow(0 12px 16px rgba(60,70,20,.25))", zIndex: "5", "--d": "1.4s" }} className="ax-3d" />
          </div>
        </div>
        <div className="svc-card svc-span4" style={{ gridColumn: "span 4", gridRow: "span 1", position: "relative", overflow: "hidden", borderRadius: "28px", background: "linear-gradient(160deg, rgba(255,255,255,.09) 0%, rgba(255,255,255,.03) 100%)", border: "1px solid rgba(255,255,255,.12)", boxShadow: "0 1px 0 rgba(255,255,255,.10) inset, 0 24px 48px rgba(0,0,0,.30)", backdropFilter: "blur(12px)", display: "flex", flexDirection: "column" }}>
          <a href="#contact" className="svc-link" data-topic="mobile" data-service={t("Мобільний застосунок")} aria-label={t("Дизайн мобільних застосунків — обговорити проєкт")}></a>
          <div style={{ padding: "28px 30px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span aria-hidden="true"></span>
              <span aria-hidden="true" className="svc-arrow" style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "#D2F53F", color: "#121611" }}>
                <svg fill="none" height="17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" style={{ display: "block" }} viewBox="0 0 24 24" width="17">
                  <path d="M7 17L17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </span>
            </div>
            <h3 style={{ margin: "16px 0 8px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "28px", lineHeight: "1.08", fontWeight: "800", letterSpacing: "-0.035em", color: "#ffffff" }}>
              {t("Дизайн мобільних застосунків")}
            </h3>
            <p style={{ margin: "0", maxWidth: "340px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15.5px", lineHeight: "24px", fontWeight: "500", color: "#b9bdb3" }}>
              {t.rich("Застосунки для\u00a0iOS та\u00a0Android: <0/><1>від макетів до\u00a0релізу в\u00a0магазинах</1>.", [<br className="only-phone" />, <b style={{ fontWeight: "700", color: "#ffffff" }} />])}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "16px" }}>
              <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.08)", color: "#e6e8df", border: "1px solid rgba(255,255,255,.14)" }}>
                iOS
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.08)", color: "#e6e8df", border: "1px solid rgba(255,255,255,.14)" }}>
                Android
              </span>
            </div>
          </div>
          <div className="svc-ill" style={{ position: "relative", flex: "1", minHeight: "170px", margin: "22px 16px 16px", borderRadius: "20px", background: "linear-gradient(180deg, rgba(255,255,255,.07), rgba(255,255,255,.02))", border: "1px solid rgba(255,255,255,.06)", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: "0", backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)", backgroundSize: "28px 28px" }}></div>
            <div style={{ position: "absolute", borderRadius: "26px", padding: "6px", background: "#141a14", boxShadow: "0 26px 50px rgba(0,0,0,.35)", left: "24%", top: "18px", width: "116px", height: "220px", transform: "rotate(-7deg)", "--d": ".2s", "--tx": "-60px", "--rot": "-10deg" }} className="ax-phone ax-phoneL">
              <div style={{ position: "relative", height: "100%", borderRadius: "20px", overflow: "hidden", background: "#ffffff" }}>
                <div style={{ position: "absolute", left: "50%", top: "6px", width: "40px", height: "10px", borderRadius: "6px", background: "#141a14", transform: "translateX(-50%)", zIndex: "2" }}></div>
                <div style={{ padding: "24px 10px 10px" }} className="ax-scroll">
                  <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "11px", lineHeight: "1.15", fontWeight: "800", color: "#121611", letterSpacing: "-0.02em", "--d": "0.65s" }} className="ax-text">
                    {t("Мій план")}
                  </span>
                  <div style={{ height: "52px", marginTop: "8px", borderRadius: "12px", background: "linear-gradient(135deg, #D2F53F, #b8e02a)", "--d": "0.75s" }} className="ax-block"></div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "7px", "--d": "0.90s" }} className="ax-row">
                    <span style={{ width: "18px", height: "18px", borderRadius: "6px", background: "#efece5" }}></span>
                    <div style={{ width: "60%", height: "4px", borderRadius: "2.0px", background: "rgba(18,22,17,.10)" }}></div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "7px", "--d": "0.98s" }} className="ax-row">
                    <span style={{ width: "18px", height: "18px", borderRadius: "6px", background: "#efece5" }}></span>
                    <div style={{ width: "60%", height: "4px", borderRadius: "2.0px", background: "rgba(18,22,17,.10)" }}></div>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ position: "absolute", borderRadius: "26px", padding: "6px", background: "#141a14", boxShadow: "0 26px 50px rgba(0,0,0,.35)", left: "52%", top: "8px", width: "116px", height: "220px", transform: "rotate(6deg)", "--d": ".35s", "--tx": "60px", "--rot": "10deg" }} className="ax-phone ax-phoneR">
              <div style={{ position: "relative", height: "100%", borderRadius: "20px", overflow: "hidden", background: "#ffffff" }}>
                <div style={{ position: "absolute", left: "50%", top: "6px", width: "40px", height: "10px", borderRadius: "6px", background: "#141a14", transform: "translateX(-50%)", zIndex: "2" }}></div>
                <div style={{ padding: "24px 10px 10px" }} className="ax-scroll">
                  <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "11px", lineHeight: "1.15", fontWeight: "800", color: "#121611", letterSpacing: "-0.02em", "--d": "0.80s" }} className="ax-text">
                    {t("Сьогодні")}
                  </span>
                  <div style={{ height: "52px", marginTop: "8px", borderRadius: "12px", background: "linear-gradient(135deg, #141a14, #3b4436)", "--d": "0.90s" }} className="ax-block"></div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "7px", "--d": "1.05s" }} className="ax-row">
                    <span style={{ width: "18px", height: "18px", borderRadius: "6px", background: "#efece5" }}></span>
                    <div style={{ width: "60%", height: "4px", borderRadius: "2.0px", background: "rgba(18,22,17,.10)" }}></div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "7px", "--d": "1.13s" }} className="ax-row">
                    <span style={{ width: "18px", height: "18px", borderRadius: "6px", background: "#efece5" }}></span>
                    <div style={{ width: "60%", height: "4px", borderRadius: "2.0px", background: "rgba(18,22,17,.10)" }}></div>
                  </div>
                </div>
              </div>
            </div>
            <img loading="lazy" decoding="async" alt="" aria-hidden="true" src="/img/sphere-s.webp" style={{ position: "absolute", height: "auto", pointerEvents: "none", left: "8%", bottom: "6px", width: "64px", filter: "drop-shadow(0 12px 16px rgba(60,70,20,.25))", zIndex: "4", "--d": "1.15s" }} className="ax-3d" />
          </div>
        </div>
        <div className="svc-card svc-span4" style={{ gridColumn: "span 4", gridRow: "span 1", position: "relative", overflow: "hidden", borderRadius: "28px", background: "linear-gradient(160deg, rgba(255,255,255,.09) 0%, rgba(255,255,255,.03) 100%)", border: "1px solid rgba(255,255,255,.12)", boxShadow: "0 1px 0 rgba(255,255,255,.10) inset, 0 24px 48px rgba(0,0,0,.30)", backdropFilter: "blur(12px)", display: "flex", flexDirection: "column" }}>
          <a href="#contact" className="svc-link" data-topic="redesign" data-service={t("Редизайн")} aria-label={t("Редизайн — обговорити проєкт")}></a>
          <div style={{ padding: "28px 30px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span aria-hidden="true"></span>
              <span aria-hidden="true" className="svc-arrow" style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "#D2F53F", color: "#121611" }}>
                <svg fill="none" height="17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" style={{ display: "block" }} viewBox="0 0 24 24" width="17">
                  <path d="M7 17L17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </span>
            </div>
            <h3 style={{ margin: "16px 0 8px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "28px", lineHeight: "1.08", fontWeight: "800", letterSpacing: "-0.035em", color: "#ffffff" }}>
              {t("Редизайн")}
            </h3>
            <p style={{ margin: "0", maxWidth: "340px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15.5px", lineHeight: "24px", fontWeight: "500", color: "#b9bdb3" }}>
              {t.rich("Оновлюємо інтерфейс, який уже працює, але втрачає користувачів, і\u00a0<0>самі впроваджуємо його в\u00a0код</0>.", [<b style={{ fontWeight: "700", color: "#ffffff" }} />])}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "16px" }}>
              <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.08)", color: "#e6e8df", border: "1px solid rgba(255,255,255,.14)" }}>
                {t("UX-аналіз")}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.08)", color: "#e6e8df", border: "1px solid rgba(255,255,255,.14)" }}>
                {t("без простою")}
              </span>
            </div>
          </div>
          <div className="svc-ill" style={{ position: "relative", flex: "1", minHeight: "170px", margin: "22px 16px 16px", borderRadius: "20px", background: "linear-gradient(180deg, rgba(255,255,255,.07), rgba(255,255,255,.02))", border: "1px solid rgba(255,255,255,.06)", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: "0", backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)", backgroundSize: "28px 28px" }}></div>
            <div style={{ position: "absolute", borderRadius: "12px", overflow: "hidden", background: "#ffffff", border: "1px solid rgba(18,22,17,.08)", boxShadow: "0 24px 48px rgba(20,26,20,.18)", left: "26px", right: "26px", top: "18px", bottom: "-16px", "--d": ".2s" }} className="ax-win">
              <div style={{ display: "flex", alignItems: "center", gap: "5px", height: "24px", padding: "0 10px", background: "#f6f4ef", borderBottom: "1px solid rgba(18,22,17,.06)" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e5c1b8" }}></span>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e8d7a4" }}></span>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#c6dcae" }}></span>
              </div>
              <div style={{ position: "relative", height: "calc(100% - 25px)" }}>
                <div style={{ position: "absolute", inset: "0", padding: "12px", background: "#eceae6", filter: "grayscale(1)" }} className="ax-before">
                  <div style={{ width: "60%", height: "6px", borderRadius: "3.0px", background: "#cfcdc7" }}></div>
                  <div style={{ height: "40px", marginTop: "8px", borderRadius: "4px", background: "#d6d4ce" }}></div>
                  <div style={{ width: "80%", height: "4px", borderRadius: "2.0px", background: "#cfcdc7", marginTop: "8px" }}></div>
                  <div style={{ width: "50%", height: "4px", borderRadius: "2.0px", background: "#cfcdc7", marginTop: "5px" }}></div>
                </div>
                <div style={{ position: "absolute", inset: "0 0 0 50%", padding: "12px 12px 12px 18px", background: "#ffffff", "--d": ".7s" }} className="ax-after">
                  <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "10px", lineHeight: "1.15", fontWeight: "800", color: "#121611", letterSpacing: "-0.02em", "--d": "1.00s" }} className="ax-text">
                    {t("Новий інтерфейс")}
                  </span>
                  <div style={{ height: "40px", marginTop: "7px", borderRadius: "10px", background: "linear-gradient(135deg, #D2F53F, #e9f7a6)", "--d": "1.10s" }} className="ax-block"></div>
                  <div style={{ display: "flex", gap: "5px", marginTop: "7px", "--d": "1.20s" }} className="ax-block">
                    <div style={{ flex: "1", height: "20px", borderRadius: "6px", background: "#f3f1ec" }}></div>
                    <div style={{ flex: "1", height: "20px", borderRadius: "6px", background: "#121611" }}></div>
                  </div>
                </div>
                <div style={{ position: "absolute", left: "50%", top: "0", bottom: "0", width: "2px", background: "#121611", transform: "translateX(-1px)", zIndex: "3", "--d": ".7s" }} className="ax-divider"></div>
                <div style={{ position: "absolute", left: "50%", top: "50%", width: "30px", height: "30px", borderRadius: "50%", background: "#D2F53F", border: "2px solid #121611", transform: "translate(-50%,-50%)", zIndex: "4", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12px", fontWeight: "800", color: "#121611", "--d": ".9s" }} className="ax-handle">
                  ⇆
                </div>
                <span style={{ position: "absolute", zIndex: "5", top: "8px", left: "8px", padding: "3px 8px", borderRadius: "7px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "9px", fontWeight: "800", background: "rgba(18,22,17,.55)", color: "#fff", "--d": ".5s" }} className="ax-label">
                  {t("До")}
                </span>
                <span style={{ position: "absolute", zIndex: "5", top: "8px", right: "8px", padding: "3px 8px", borderRadius: "7px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "9px", fontWeight: "800", background: "#121611", color: "#D2F53F", "--d": "1.3s" }} className="ax-label">
                  {t("Після")}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="svc-card svc-span4" style={{ gridColumn: "span 4", gridRow: "span 1", position: "relative", overflow: "hidden", borderRadius: "28px", background: "linear-gradient(160deg, rgba(255,255,255,.09) 0%, rgba(255,255,255,.03) 100%)", border: "1px solid rgba(255,255,255,.12)", boxShadow: "0 1px 0 rgba(255,255,255,.10) inset, 0 24px 48px rgba(0,0,0,.30)", backdropFilter: "blur(12px)", display: "flex", flexDirection: "column" }}>
          <a href="#contact" className="svc-link" data-topic="audit" data-service={t("Аудит і\u00a0брендинг")} aria-label={t("Аудит і брендинг — обговорити проєкт")}></a>
          <div style={{ padding: "28px 30px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span aria-hidden="true"></span>
              <span aria-hidden="true" className="svc-arrow" style={{ flex: "none", width: "44px", height: "44px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "#D2F53F", color: "#121611" }}>
                <svg fill="none" height="17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" style={{ display: "block" }} viewBox="0 0 24 24" width="17">
                  <path d="M7 17L17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </span>
            </div>
            <h3 style={{ margin: "16px 0 8px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "28px", lineHeight: "1.08", fontWeight: "800", letterSpacing: "-0.035em", color: "#ffffff" }}>
              {t("Аудит і\u00a0брендинг")}
            </h3>
            <p style={{ margin: "0", maxWidth: "340px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15.5px", lineHeight: "24px", fontWeight: "500", color: "#b9bdb3" }}>
              {t.rich("<0>Знаходимо слабкі місця продукту</0> й\u00a0оформлюємо впізнаваний вигляд.", [<b style={{ fontWeight: "700", color: "#ffffff" }} />])}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "16px" }}>
              <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.08)", color: "#e6e8df", border: "1px solid rgba(255,255,255,.14)" }}>
                {t("UX-аудит")}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", height: "28px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.08)", color: "#e6e8df", border: "1px solid rgba(255,255,255,.14)" }}>
                {t("айдентика")}
              </span>
            </div>
          </div>
          <div className="svc-ill" style={{ position: "relative", flex: "1", minHeight: "170px", margin: "22px 16px 16px", borderRadius: "20px", background: "linear-gradient(180deg, rgba(255,255,255,.07), rgba(255,255,255,.02))", border: "1px solid rgba(255,255,255,.06)", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: "0", backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)", backgroundSize: "28px 28px" }}></div>
            <div style={{ position: "absolute", left: "22px", top: "16px", right: "96px", bottom: "-12px", borderRadius: "14px", background: "#ffffff", border: "1px solid rgba(18,22,17,.06)", boxShadow: "0 22px 44px rgba(20,26,20,.14)", padding: "14px 16px", "--d": ".2s" }} className="ax-win">
              <div style={{ display: "flex", alignItems: "center", gap: "12px", "--d": ".55s" }} className="ax-block ax-aa">
                <div style={{ width: "46px", height: "46px", borderRadius: "14px", background: "#121611", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg fill="#D2F53F" height="22" viewBox="0 0 24 24" width="22">
                    <path d="M12 0C12.9 7.6 16.4 11.1 24 12C16.4 12.9 12.9 16.4 12 24C11.1 16.4 7.6 12.9 0 12C7.6 11.1 11.1 7.6 12 0Z" />
                  </svg>
                </div>
                <div>
                  <span className="svc-cta-title" style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "30px", lineHeight: "1", fontWeight: "800", letterSpacing: "-0.04em", color: "#121611" }}>
                    Aa
                  </span>
                  <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "8px", fontWeight: "600", color: "#8b8e85" }}>
                    Montserrat · 800
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
                <div style={{ textAlign: "center", "--d": "0.75s", "--i": "0" }} className="ax-swatch">
                  <div style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#121611", border: "1px solid #e4dfd5" }}></div>
                  <span style={{ display: "block", marginTop: "4px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "7.5px", fontWeight: "600", color: "#8b8e85" }}>
                    #121611
                  </span>
                </div>
                <div style={{ textAlign: "center", "--d": "0.87s", "--i": "1" }} className="ax-swatch">
                  <div style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#D2F53F", border: "1px solid #e4dfd5" }}></div>
                  <span style={{ display: "block", marginTop: "4px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "7.5px", fontWeight: "600", color: "#8b8e85" }}>
                    #D2F53F
                  </span>
                </div>
                <div style={{ textAlign: "center", "--d": "0.99s", "--i": "2" }} className="ax-swatch">
                  <div style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#E6E8DF", border: "1px solid #e4dfd5" }}></div>
                  <span style={{ display: "block", marginTop: "4px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "7.5px", fontWeight: "600", color: "#8b8e85" }}>
                    #E6E8DF
                  </span>
                </div>
                <div style={{ textAlign: "center", "--d": "1.11s", "--i": "3" }} className="ax-swatch">
                  <div style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#ffffff", border: "1px solid #e4dfd5" }}></div>
                  <span style={{ display: "block", marginTop: "4px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "7.5px", fontWeight: "600", color: "#8b8e85" }}>
                    #FFFFFF
                  </span>
                </div>
              </div>
            </div>
            <img loading="lazy" decoding="async" alt="" aria-hidden="true" src="/img/ivory-cube-s.webp" style={{ position: "absolute", height: "auto", pointerEvents: "none", right: "14px", top: "12px", width: "70px", transform: "rotate(-8deg)", filter: "drop-shadow(0 14px 18px rgba(60,70,20,.22))", "--d": "1.25s" }} className="ax-3d" />
            <img loading="lazy" decoding="async" alt="" aria-hidden="true" src="/img/star-s.webp" style={{ position: "absolute", height: "auto", pointerEvents: "none", right: "30px", bottom: "6px", width: "44px", transform: "rotate(16deg)", filter: "drop-shadow(0 8px 12px rgba(120,160,10,.35))", "--d": "1.4s" }} className="ax-3d" />
          </div>
        </div>
        <div className="svc-cta" style={{ gridColumn: "span 12", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "32px", padding: "36px 40px", borderRadius: "28px", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.12)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <span className="svc-cta-ico" style={{ width: "64px", height: "64px", borderRadius: "20px", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", boxShadow: "0 10px 24px rgba(150,190,20,.28)" }}>
              <svg aria-hidden="true" fill="#121611" height="28" viewBox="0 0 24 24" width="28">
                <path d="M12 0C12.9 7.6 16.4 11.1 24 12C16.4 12.9 12.9 16.4 12 24C11.1 16.4 7.6 12.9 0 12C7.6 11.1 11.1 7.6 12 0Z" />
              </svg>
            </span>
            <div>
              <b className="svc-cta-title" style={{ display: "block", marginBottom: "10px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "30px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-0.03em", color: "#ffffff" }}>
                {t("Не\u00a0знайшли свою задачу?")}
              </b>
              <span style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "17px", lineHeight: "27px", fontWeight: "500", color: "#b9bdb3" }}>
                {t.rich("Розкажіть ідею на\u00a0<0>безкоштовній консультації</0>\u00a0— підберемо формат, <1/>а\u00a0за\u00a024\u00a0години покажемо <2>клікабельний прототип</2>.", [<b style={{ color: "#ffffff" }} />, <br />, <b style={{ color: "#ffffff" }} />])}
              </span>
            </div>
          </div>
          <a className="btn-xl is-lime" href="#contact" style={{ display: "inline-flex", alignItems: "center", gap: "16px", height: "68px", boxSizing: "border-box", padding: "0 9.0px 0 34px", borderRadius: "999px", textDecoration: "none", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "21px", fontWeight: "600", whiteSpace: "nowrap", background: "#D2F53F", color: "#121611" }}>
            <span>
              {t("Обговорити проєкт")}
            </span>
            <span aria-hidden="true" style={{ flex: "none", width: "50px", height: "50px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "#121611", color: "#ffffff" }}>
              <svg fill="none" height="21" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" style={{ display: "block" }} viewBox="0 0 24 24" width="21">
                <path d="M7 17L17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    <SvcFit />
    </section>
  );
}
