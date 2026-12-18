// Stage rows (collapsed) and cards (expanded). Rows/card 02 come from the landing design,
// cards 01, 03, 04, 05 from the canvas board "Етапи · розкриті стани".

export const STAGE_ROWS = [
  (
    <div className="proc-row" style={{ display: "grid", gridTemplateColumns: "48px 1fr auto 40px", gap: "20px", alignItems: "center", padding: "22px 28px" }}>
      <span style={{ width: "48px", height: "48px", borderRadius: "14px", background: "#E6E8DF", border: "1px solid #DCDFD3", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block", flex: "none" }}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" />
        </svg>
      </span>
      <div>
        <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12px", fontWeight: "700", letterSpacing: ".14em", textTransform: "uppercase", color: "#a3a69d" }}>
          01 · Розуміння
        </span>
        <h3 style={{ margin: "4px 0 0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "22px", lineHeight: "1.2", fontWeight: "800", letterSpacing: "-0.02em", color: "#121611" }}>
          Бриф
        </h3>
        <span style={{ display: "block", marginTop: "4px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "14px", fontWeight: "500", color: "#55584f" }}>
          Погоджений бриф і&nbsp;карта сторінок
        </span>
      </div>
      <span></span>
      <span style={{ width: "40px", height: "40px", borderRadius: "50%", border: "1.5px solid #dcd7cc", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
    </div>
  ),
  (
    <div className="proc-row" style={{ display: "grid", gridTemplateColumns: "48px 1fr auto 40px", gap: "20px", alignItems: "center", padding: "22px 28px" }}>
      <span style={{ width: "48px", height: "48px", borderRadius: "14px", background: "#E6E8DF", border: "1px solid #DCDFD3", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block", flex: "none" }}>
          <path d="M14 4l6 6-8.5 8.5a3 3 0 0 1-4.2 0l-1.8-1.8a3 3 0 0 1 0-4.2z" />
          <path d="M3 21c1.5-.3 3-1 3.5-2.5" />
        </svg>
      </span>
      <div>
        <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12px", fontWeight: "700", letterSpacing: ".14em", textTransform: "uppercase", color: "#a3a69d" }}>
          02 · Прототип
        </span>
        <h3 style={{ margin: "4px 0 0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "22px", lineHeight: "1.2", fontWeight: "800", letterSpacing: "-0.02em", color: "#121611" }}>
          Інтерактивний прототип
        </h3>
        <span style={{ display: "block", marginTop: "4px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "14px", fontWeight: "500", color: "#55584f" }}>
          Клікабельний макет за&nbsp;24 години
        </span>
      </div>
      <span></span>
      <span style={{ width: "40px", height: "40px", borderRadius: "50%", border: "1.5px solid #dcd7cc", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
    </div>
  ),
  (
    <div className="proc-row" style={{ display: "grid", gridTemplateColumns: "48px 1fr auto 40px", gap: "20px", alignItems: "center", padding: "22px 28px" }}>
      <span style={{ width: "48px", height: "48px", borderRadius: "14px", background: "#E6E8DF", border: "1px solid #DCDFD3", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block", flex: "none" }}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18" />
          <path d="M9 9v12" />
        </svg>
      </span>
      <div>
        <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12px", fontWeight: "700", letterSpacing: ".14em", textTransform: "uppercase", color: "#a3a69d" }}>
          03 · Візуал
        </span>
        <h3 style={{ margin: "4px 0 0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "22px", lineHeight: "1.2", fontWeight: "800", letterSpacing: "-0.02em", color: "#121611" }}>
          Дизайн
        </h3>
        <span style={{ display: "block", marginTop: "4px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "14px", fontWeight: "500", color: "#55584f" }}>
          Фінальні макети й&nbsp;дизайн-система
        </span>
      </div>
      <span></span>
      <span style={{ width: "40px", height: "40px", borderRadius: "50%", border: "1.5px solid #dcd7cc", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
    </div>
  ),
  (
    <div className="proc-row" style={{ display: "grid", gridTemplateColumns: "48px 1fr auto 40px", gap: "20px", alignItems: "center", padding: "22px 28px", borderTop: "1px solid rgba(18,22,17,.07)" }}>
      <span style={{ width: "48px", height: "48px", borderRadius: "14px", background: "#E6E8DF", border: "1px solid #DCDFD3", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block", flex: "none" }}>
          <path d="M8 8l-4 4 4 4" />
          <path d="M16 8l4 4-4 4" />
          <path d="M13.5 5l-3 14" />
        </svg>
      </span>
      <div>
        <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12px", fontWeight: "700", letterSpacing: ".14em", textTransform: "uppercase", color: "#a3a69d" }}>
          04 · Розробка
        </span>
        <h3 style={{ margin: "4px 0 0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "22px", lineHeight: "1.2", fontWeight: "800", letterSpacing: "-0.02em", color: "#121611" }}>
          Розробка та&nbsp;інтеграція
        </h3>
        <span style={{ display: "block", marginTop: "4px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "14px", fontWeight: "500", color: "#55584f" }}>
          Робоча версія на&nbsp;тестовому домені
        </span>
      </div>
      <span></span>
      <span style={{ width: "40px", height: "40px", borderRadius: "50%", border: "1.5px solid #dcd7cc", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
    </div>
  ),
  (
    <div className="proc-row" style={{ display: "grid", gridTemplateColumns: "48px 1fr auto 40px", gap: "20px", alignItems: "center", padding: "22px 28px", borderTop: "1px solid rgba(18,22,17,.07)" }}>
      <span style={{ width: "48px", height: "48px", borderRadius: "14px", background: "#E6E8DF", border: "1px solid #DCDFD3", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block", flex: "none" }}>
          <circle cx="12" cy="12" r="9" />
          <path d="M8 12.5l2.5 2.5L16 9.5" />
        </svg>
      </span>
      <div>
        <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12px", fontWeight: "700", letterSpacing: ".14em", textTransform: "uppercase", color: "#a3a69d" }}>
          05 · Перевірка
        </span>
        <h3 style={{ margin: "4px 0 0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "22px", lineHeight: "1.2", fontWeight: "800", letterSpacing: "-0.02em", color: "#121611" }}>
          Тестування
        </h3>
        <span style={{ display: "block", marginTop: "4px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "14px", fontWeight: "500", color: "#55584f" }}>
          Продукт перевірений на&nbsp;всіх пристроях
        </span>
      </div>
      <span></span>
      <span style={{ width: "40px", height: "40px", borderRadius: "50%", border: "1.5px solid #dcd7cc", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
    </div>
  ),
];

export const STAGE_CARDS = [
  (
    <div style={{ position: "relative", overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 280px", gap: "32px", padding: "36px", borderRadius: "26px", background: "radial-gradient(120% 120% at 100% 0%, #26301f 0%, #141a14 60%)", border: "1px solid rgba(210,245,63,.28)" }} className="proc-card">
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)", backgroundSize: "80px 80px", backgroundPosition: "39px 39px" }}></div>
      <div aria-hidden="true" style={{ position: "absolute", right: "-140px", top: "-180px", width: "460px", height: "460px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(210,245,63,.32), rgba(210,245,63,0))" }}></div>
      <div style={{ position: "relative", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <span style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="12" cy="12" r="1.5" />
            </svg>
          </span>
          <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: ".16em", textTransform: "uppercase", color: "#a9ada2" }}>
            Етап 01 · Розуміння
          </span>
        </div>
        <h3 style={{ margin: "18px 0 0", fontSize: "36px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.03em", color: "#ffffff" }}>
          Бриф
        </h3>
        <p style={{ margin: "12px 0 0", fontSize: "16px", lineHeight: "26px", fontWeight: "500", color: "#c9ccc4" }}>
          <b style={{ color: "#ffffff" }}>
            20 хвилин консультації
          </b>
          &nbsp;— розбираємося у&nbsp;вашому бізнесі, аудиторії та&nbsp;цілях і&nbsp;фіксуємо все в&nbsp;брифі.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "18px" }}>
          <span style={{ display: "inline-flex", alignItems: "center", height: "30px", padding: "0 12px", borderRadius: "999px", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", color: "#e6e8df" }}>
            Консультація
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", height: "30px", padding: "0 12px", borderRadius: "999px", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", color: "#e6e8df" }}>
            Бриф
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", height: "30px", padding: "0 12px", borderRadius: "999px", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", color: "#e6e8df" }}>
            Карта сторінок
          </span>
        </div>
        <div style={{ display: "flex", gap: "6px", marginTop: "auto", paddingTop: "24px", maxWidth: "260px" }}>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "#D2F53F" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "rgba(255,255,255,.14)" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "rgba(255,255,255,.14)" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "rgba(255,255,255,.14)" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "rgba(255,255,255,.14)" }}></span>
        </div>
      </div>
      <div style={{ position: "relative", height: "240px" }}>
        <div style={{ position: "absolute", left: "0", right: "24px", top: "0", bottom: "0", borderRadius: "16px", background: "#f3efe9", overflow: "hidden", border: "1px solid rgba(255,255,255,.4)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "5px", height: "24px", padding: "0 10px", background: "#ffffff", borderBottom: "1px solid #e4dfd5" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e5c1b8" }}></span>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e8d7a4" }}></span>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#c6dcae" }}></span>
            <span style={{ marginLeft: "8px", fontSize: "9px", color: "#8b8e85" }}>
              бриф проєкту
            </span>
          </div>
          <div style={{ padding: "14px 16px" }}>
            <span style={{ display: "block", fontSize: "14px", fontWeight: "800", color: "#121611" }}>
              Цілі та&nbsp;аудиторія
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "10px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "12px", height: "12px", borderRadius: "4px", background: "#D2F53F" }}></span>
                <span style={{ width: "70%", height: "6px", borderRadius: "3px", background: "rgba(18,22,17,.14)" }}></span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "12px", height: "12px", borderRadius: "4px", background: "#D2F53F" }}></span>
                <span style={{ width: "55%", height: "6px", borderRadius: "3px", background: "rgba(18,22,17,.14)" }}></span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "12px", height: "12px", borderRadius: "4px", background: "#D2F53F" }}></span>
                <span style={{ width: "62%", height: "6px", borderRadius: "3px", background: "rgba(18,22,17,.14)" }}></span>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "16px" }}>
              <span style={{ width: "56px", height: "20px", borderRadius: "6px", background: "#121611" }}></span>
              <span style={{ width: "1px", height: "10px", background: "#b9b4a8" }}></span>
              <span style={{ width: "140px", height: "1px", background: "#b9b4a8" }}></span>
              <div style={{ display: "flex", gap: "20px" }}>
                <span style={{ width: "1px", height: "10px", background: "#b9b4a8", marginLeft: "0" }}></span>
              </div>
              <div style={{ display: "flex", gap: "12px" }}>
                <span style={{ width: "50px", height: "26px", borderRadius: "6px", background: "#ffffff", border: "1px solid #e4dfd5" }}></span>
                <span style={{ width: "50px", height: "26px", borderRadius: "6px", background: "#E6E8DF", border: "1px solid #e4dfd5" }}></span>
                <span style={{ width: "50px", height: "26px", borderRadius: "6px", background: "#ffffff", border: "1px solid #e4dfd5" }}></span>
              </div>
            </div>
          </div>
        </div>
        <span style={{ position: "absolute", right: "0", bottom: "-10px", display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px 8px 8px", borderRadius: "14px", background: "rgba(20,26,20,.88)", border: "1px solid rgba(255,255,255,.18)", backdropFilter: "blur(12px)" }}>
          <span style={{ width: "24px", height: "24px", borderRadius: "8px", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <span style={{ fontSize: "11px", fontWeight: "700", color: "#ffffff", lineHeight: "1.2" }}>
            Погоджено
            <br />
            <span style={{ fontWeight: "500", color: "#c9ccc4" }}>
              бриф і&nbsp;карта сторінок
            </span>
          </span>
        </span>
      </div>
    </div>
  ),
  (
    <div className="proc-card" style={{ position: "relative", overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 320px", gap: "32px", padding: "36px", borderRadius: "26px", background: "radial-gradient(120% 120% at 100% 0%, #26301f 0%, #141a14 60%)", margin: "8px 0", border: "1px solid rgba(210,245,63,.28)" }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)", backgroundSize: "80px 80px", backgroundPosition: "39px 39px" }}></div>
      <div aria-hidden="true" style={{ position: "absolute", right: "-140px", top: "-180px", width: "460px", height: "460px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(210,245,63,.32), rgba(210,245,63,0))" }}></div>
      <div style={{ position: "relative", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <span style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block", flex: "none" }}>
              <path d="M14 4l6 6-8.5 8.5a3 3 0 0 1-4.2 0l-1.8-1.8a3 3 0 0 1 0-4.2z" />
              <path d="M3 21c1.5-.3 3-1 3.5-2.5" />
            </svg>
          </span>
          <span style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "13px", fontWeight: "700", letterSpacing: ".16em", textTransform: "uppercase", color: "#a9ada2" }}>
            Етап 02 · Прототип
          </span>
        </div>
        <h3 className="proc-h3" style={{ margin: "18px 0 0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "36px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.03em", color: "#ffffff" }}>
          Інтерактивний прототип
        </h3>
        <p style={{ margin: "12px 0 0", maxWidth: "420px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", lineHeight: "26px", fontWeight: "500", color: "#c9ccc4" }}>
          <b style={{ color: "#ffffff" }}>
            Прототип, який можна прокликати
          </b>
          &nbsp;— ви&nbsp;бачите й&nbsp;тестуєте продукт ще до&nbsp;початку розробки.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "18px" }}>
          <span style={{ display: "inline-flex", alignItems: "center", height: "30px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", color: "#e6e8df" }}>
            Карта екранів
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", height: "30px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", color: "#e6e8df" }}>
            Сценарії користувача
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", height: "30px", padding: "0 12px", borderRadius: "999px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", color: "#e6e8df" }}>
            Клікабельний макет
          </span>
        </div>
        <div style={{ display: "flex", gap: "6px", marginTop: "auto", paddingTop: "24px", maxWidth: "260px" }}>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "#D2F53F" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "#D2F53F" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "rgba(255,255,255,.14)" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "rgba(255,255,255,.14)" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "rgba(255,255,255,.14)" }}></span>
        </div>
      </div>
      <div className="proc-mock" style={{ position: "relative", height: "230px" }}>
        <div style={{ position: "absolute", left: "0", right: "24px", top: "0", bottom: "0", borderRadius: "16px", background: "#f3efe9", overflow: "hidden", border: "1px solid rgba(255,255,255,.4)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "5px", height: "24px", padding: "0 10px", background: "#ffffff", borderBottom: "1px solid #e4dfd5" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e5c1b8" }}></span>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e8d7a4" }}></span>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#c6dcae" }}></span>
            <span style={{ marginLeft: "8px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "9px", color: "#8b8e85" }}>
              prototype · 12 екранів
            </span>
          </div>
          <div style={{ padding: "14px 16px" }}>
            <span style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", lineHeight: "1.15", fontWeight: "800", color: "#121611", maxWidth: "70%" }}>
              Ваш продукт ще до&nbsp;розробки
            </span>
            <div style={{ width: "46%", height: "6px", borderRadius: "3px", background: "rgba(18,22,17,.12)", marginTop: "10px" }}></div>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginTop: "12px", height: "26px", padding: "0 4px 0 12px", borderRadius: "13px", background: "#121611", color: "#fff", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "9px", fontWeight: "700" }}>
              Спробувати
              <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#D2F53F" }}></span>
            </span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px", marginTop: "14px" }}>
              <div style={{ height: "54px", borderRadius: "10px", background: "#ffffff", border: "1px solid #ece8df" }}></div>
              <div style={{ height: "54px", borderRadius: "10px", background: "#E6E8DF", border: "1px solid #ece8df" }}></div>
              <div style={{ height: "54px", borderRadius: "10px", background: "#ffffff", border: "1px solid #ece8df" }}></div>
            </div>
          </div>
        </div>
        <span style={{ position: "absolute", left: "108px", top: "84px", width: "46px", height: "46px", borderRadius: "50%", border: "2px solid rgba(210,245,63,.9)", boxShadow: "0 0 0 10px rgba(210,245,63,.18)" }}></span>
        <svg width="22" height="22" viewBox="0 0 24 24" style={{ position: "absolute", left: "128px", top: "104px" }} fill="#ffffff" stroke="#121611" strokeWidth="1.6" strokeLinejoin="round">
          <path d="M4 2l16 9-7 2-3 7z" />
        </svg>
        <span style={{ position: "absolute", right: "0", bottom: "-10px", display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px 8px 8px", borderRadius: "14px", background: "rgba(20,26,20,.88)", border: "1px solid rgba(255,255,255,.18)", backdropFilter: "blur(12px)", fontFamily: "'Montserrat', 'Onest', sans-serif" }}>
          <span style={{ width: "24px", height: "24px", borderRadius: "8px", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block", flex: "none" }}>
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <span style={{ fontSize: "11px", fontWeight: "700", color: "#ffffff", lineHeight: "1.2" }}>
            Готово
            <br />
            <span style={{ fontWeight: "500", color: "#c9ccc4" }}>
              за&nbsp;24 години
            </span>
          </span>
        </span>
      </div>
    </div>
  ),
  (
    <div style={{ position: "relative", overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 280px", gap: "32px", padding: "36px", borderRadius: "26px", background: "radial-gradient(120% 120% at 100% 0%, #26301f 0%, #141a14 60%)", border: "1px solid rgba(210,245,63,.28)" }} className="proc-card">
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)", backgroundSize: "80px 80px", backgroundPosition: "39px 39px" }}></div>
      <div aria-hidden="true" style={{ position: "absolute", right: "-140px", top: "-180px", width: "460px", height: "460px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(210,245,63,.32), rgba(210,245,63,0))" }}></div>
      <div style={{ position: "relative", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <span style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M3 9h18" />
              <path d="M9 9v12" />
            </svg>
          </span>
          <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: ".16em", textTransform: "uppercase", color: "#a9ada2" }}>
            Етап 03 · Візуал
          </span>
        </div>
        <h3 style={{ margin: "18px 0 0", fontSize: "36px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.03em", color: "#ffffff" }}>
          Дизайн
        </h3>
        <p style={{ margin: "12px 0 0", fontSize: "16px", lineHeight: "26px", fontWeight: "500", color: "#c9ccc4" }}>
          <b style={{ color: "#ffffff" }}>
            Фінальні макети на&nbsp;основі прототипу
          </b>
          &nbsp;— у&nbsp;стилі вашого бренду, разом із&nbsp;дизайн-системою для&nbsp;розвитку продукту.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "18px" }}>
          <span style={{ display: "inline-flex", alignItems: "center", height: "30px", padding: "0 12px", borderRadius: "999px", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", color: "#e6e8df" }}>
            Макети всіх екранів
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", height: "30px", padding: "0 12px", borderRadius: "999px", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", color: "#e6e8df" }}>
            Дизайн-система
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", height: "30px", padding: "0 12px", borderRadius: "999px", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", color: "#e6e8df" }}>
            Адаптив
          </span>
        </div>
        <div style={{ display: "flex", gap: "6px", marginTop: "auto", paddingTop: "24px", maxWidth: "260px" }}>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "#D2F53F" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "#D2F53F" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "#D2F53F" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "rgba(255,255,255,.14)" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "rgba(255,255,255,.14)" }}></span>
        </div>
      </div>
      <div style={{ position: "relative", height: "240px" }}>
        <div style={{ position: "absolute", left: "0", right: "24px", top: "0", bottom: "0", borderRadius: "16px", background: "#f3efe9", overflow: "hidden", border: "1px solid rgba(255,255,255,.4)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "5px", height: "24px", padding: "0 10px", background: "#ffffff", borderBottom: "1px solid #e4dfd5" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e5c1b8" }}></span>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e8d7a4" }}></span>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#c6dcae" }}></span>
            <span style={{ marginLeft: "8px", fontSize: "9px", color: "#8b8e85" }}>
              дизайн-система
            </span>
          </div>
          <div style={{ padding: "14px 16px" }}>
            <div style={{ display: "flex", gap: "8px" }}>
              <span style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#141a14" }}></span>
              <span style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#D2F53F" }}></span>
              <span style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#E6E8DF", border: "1px solid #DCDFD3", boxSizing: "border-box" }}></span>
              <span style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#ffffff", border: "1px solid #e4dfd5", boxSizing: "border-box" }}></span>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "12px", marginTop: "14px" }}>
              <span style={{ fontSize: "40px", lineHeight: "1", fontWeight: "800", letterSpacing: "-0.04em", color: "#121611" }}>
                Aa
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", paddingBottom: "4px" }}>
                <span style={{ width: "90px", height: "7px", borderRadius: "3px", background: "rgba(18,22,17,.5)" }}></span>
                <span style={{ width: "64px", height: "6px", borderRadius: "3px", background: "rgba(18,22,17,.14)" }}></span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", height: "26px", padding: "0 4px 0 12px", borderRadius: "13px", background: "#121611", color: "#fff", fontSize: "9px", fontWeight: "700" }}>
                Кнопка
                <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#D2F53F" }}></span>
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", height: "26px", padding: "0 12px", borderRadius: "13px", border: "1.5px solid #121611", boxSizing: "border-box", fontSize: "9px", fontWeight: "700", color: "#121611" }}>
                Кнопка
              </span>
            </div>
          </div>
        </div>
        <span style={{ position: "absolute", right: "0", bottom: "-10px", display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px 8px 8px", borderRadius: "14px", background: "rgba(20,26,20,.88)", border: "1px solid rgba(255,255,255,.18)", backdropFilter: "blur(12px)" }}>
          <span style={{ width: "24px", height: "24px", borderRadius: "8px", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <span style={{ fontSize: "11px", fontWeight: "700", color: "#ffffff", lineHeight: "1.2" }}>
            Затверджено
            <br />
            <span style={{ fontWeight: "500", color: "#c9ccc4" }}>
              макети й&nbsp;дизайн-система
            </span>
          </span>
        </span>
      </div>
    </div>
  ),
  (
    <div style={{ position: "relative", overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 280px", gap: "32px", padding: "36px", borderRadius: "26px", background: "radial-gradient(120% 120% at 100% 0%, #26301f 0%, #141a14 60%)", border: "1px solid rgba(210,245,63,.28)" }} className="proc-card">
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)", backgroundSize: "80px 80px", backgroundPosition: "39px 39px" }}></div>
      <div aria-hidden="true" style={{ position: "absolute", right: "-140px", top: "-180px", width: "460px", height: "460px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(210,245,63,.32), rgba(210,245,63,0))" }}></div>
      <div style={{ position: "relative", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <span style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
              <path d="M8 8l-4 4 4 4" />
              <path d="M16 8l4 4-4 4" />
              <path d="M13.5 5l-3 14" />
            </svg>
          </span>
          <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: ".16em", textTransform: "uppercase", color: "#a9ada2" }}>
            Етап 04 · Розробка
          </span>
        </div>
        <h3 style={{ margin: "18px 0 0", fontSize: "36px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.03em", color: "#ffffff" }}>
          Розробка та&nbsp;інтеграція
        </h3>
        <p style={{ margin: "12px 0 0", fontSize: "16px", lineHeight: "26px", fontWeight: "500", color: "#c9ccc4" }}>
          <b style={{ color: "#ffffff" }}>
            Дизайн переходить у&nbsp;код без&nbsp;втрат
          </b>
          &nbsp;— бо&nbsp;дизайн і&nbsp;розробка в&nbsp;одній команді. Підключаємо форми та&nbsp;потрібні сервіси.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "18px" }}>
          <span style={{ display: "inline-flex", alignItems: "center", height: "30px", padding: "0 12px", borderRadius: "999px", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", color: "#e6e8df" }}>
            Верстка
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", height: "30px", padding: "0 12px", borderRadius: "999px", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", color: "#e6e8df" }}>
            Інтеграції
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", height: "30px", padding: "0 12px", borderRadius: "999px", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", color: "#e6e8df" }}>
            Тестовий домен
          </span>
        </div>
        <div style={{ display: "flex", gap: "6px", marginTop: "auto", paddingTop: "24px", maxWidth: "260px" }}>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "#D2F53F" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "#D2F53F" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "#D2F53F" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "#D2F53F" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "rgba(255,255,255,.14)" }}></span>
        </div>
      </div>
      <div style={{ position: "relative", height: "240px" }}>
        <div style={{ position: "absolute", left: "0", right: "24px", top: "0", bottom: "0", borderRadius: "16px", background: "#f3efe9", overflow: "hidden", border: "1px solid rgba(255,255,255,.4)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "5px", height: "24px", padding: "0 10px", background: "#ffffff", borderBottom: "1px solid #e4dfd5" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e5c1b8" }}></span>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e8d7a4" }}></span>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#c6dcae" }}></span>
            <span style={{ marginLeft: "8px", fontSize: "9px", color: "#8b8e85" }}>
              тестовий домен
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "9px", padding: "12px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: "10px", fontWeight: "700", color: "#121611" }}>
                Збірка проєкту
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", height: "16px", padding: "0 7px", borderRadius: "8px", background: "#121611", fontSize: "8px", fontWeight: "700", color: "#ffffff" }}>
                <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#D2F53F" }}></span>
                Онлайн
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "10px 12px", borderRadius: "10px", background: "#141a14" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "8px", fontSize: "7px", fontWeight: "600", color: "#6f7569" }}>
                  1
                </span>
                <span style={{ width: "26px", height: "6px", borderRadius: "3px", background: "#D2F53F" }}></span>
                <span style={{ width: "70px", height: "6px", borderRadius: "3px", background: "rgba(255,255,255,.3)" }}></span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "8px", fontSize: "7px", fontWeight: "600", color: "#6f7569" }}>
                  2
                </span>
                <span style={{ width: "10px" }}></span>
                <span style={{ width: "38px", height: "6px", borderRadius: "3px", background: "#D2F53F" }}></span>
                <span style={{ width: "54px", height: "6px", borderRadius: "3px", background: "rgba(255,255,255,.14)" }}></span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "8px", fontSize: "7px", fontWeight: "600", color: "#6f7569" }}>
                  3
                </span>
                <span style={{ width: "22px" }}></span>
                <span style={{ width: "84px", height: "6px", borderRadius: "3px", background: "rgba(255,255,255,.3)" }}></span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "8px", fontSize: "7px", fontWeight: "600", color: "#6f7569" }}>
                  4
                </span>
                <span style={{ width: "10px" }}></span>
                <span style={{ width: "30px", height: "6px", borderRadius: "3px", background: "#D2F53F" }}></span>
                <span style={{ width: "44px", height: "6px", borderRadius: "3px", background: "rgba(255,255,255,.14)" }}></span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "8px", fontSize: "7px", fontWeight: "600", color: "#6f7569" }}>
                  5
                </span>
                <span style={{ width: "26px", height: "6px", borderRadius: "3px", background: "#D2F53F" }}></span>
                <span style={{ width: "2px", height: "9px", background: "#ffffff" }}></span>
              </div>
            </div>
            <span style={{ fontSize: "10px", fontWeight: "700", color: "#121611" }}>
              Інтеграції
            </span>
            <div style={{ display: "flex", gap: "5px" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", height: "22px", padding: "0 7px 0 4px", borderRadius: "11px", background: "#ffffff", border: "1px solid #e4dfd5", boxSizing: "border-box", fontSize: "8.5px", fontWeight: "600", color: "#121611" }}>
                <span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                Форми
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", height: "22px", padding: "0 7px 0 4px", borderRadius: "11px", background: "#ffffff", border: "1px solid #e4dfd5", boxSizing: "border-box", fontSize: "8.5px", fontWeight: "600", color: "#121611" }}>
                <span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                Telegram
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", height: "22px", padding: "0 7px 0 4px", borderRadius: "11px", background: "#ffffff", border: "1px solid #e4dfd5", boxSizing: "border-box", fontSize: "8.5px", fontWeight: "600", color: "#121611" }}>
                <span style={{ width: "14px", height: "14px", borderRadius: "50%", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                Пошта
              </span>
            </div>
          </div>
        </div>
        <span style={{ position: "absolute", right: "0", bottom: "-10px", display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px 8px 8px", borderRadius: "14px", background: "rgba(20,26,20,.88)", border: "1px solid rgba(255,255,255,.18)", backdropFilter: "blur(12px)" }}>
          <span style={{ width: "24px", height: "24px", borderRadius: "8px", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <span style={{ fontSize: "11px", fontWeight: "700", color: "#ffffff", lineHeight: "1.2" }}>
            Працює
            <br />
            <span style={{ fontWeight: "500", color: "#c9ccc4" }}>
              робоча версія онлайн
            </span>
          </span>
        </span>
      </div>
    </div>
  ),
  (
    <div style={{ position: "relative", overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 280px", gap: "32px", padding: "36px", borderRadius: "26px", background: "radial-gradient(120% 120% at 100% 0%, #26301f 0%, #141a14 60%)", border: "1px solid rgba(210,245,63,.28)" }} className="proc-card">
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", backgroundImage: "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)", backgroundSize: "80px 80px", backgroundPosition: "39px 39px" }}></div>
      <div aria-hidden="true" style={{ position: "absolute", right: "-140px", top: "-180px", width: "460px", height: "460px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(210,245,63,.32), rgba(210,245,63,0))" }}></div>
      <div style={{ position: "relative", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <span style={{ width: "44px", height: "44px", borderRadius: "14px", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
              <circle cx="12" cy="12" r="9" />
              <path d="M8 12.5l2.5 2.5L16 9.5" />
            </svg>
          </span>
          <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: ".16em", textTransform: "uppercase", color: "#a9ada2" }}>
            Етап 05 · Перевірка
          </span>
        </div>
        <h3 style={{ margin: "18px 0 0", fontSize: "36px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.03em", color: "#ffffff" }}>
          Тестування
        </h3>
        <p style={{ margin: "12px 0 0", fontSize: "16px", lineHeight: "26px", fontWeight: "500", color: "#c9ccc4" }}>
          <b style={{ color: "#ffffff" }}>
            Перевіряємо кожен екран
          </b>
          {" "}на&nbsp;телефонах, планшетах і&nbsp;компʼютерах, виправляємо дрібниці й&nbsp;запускаємо продукт.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "18px" }}>
          <span style={{ display: "inline-flex", alignItems: "center", height: "30px", padding: "0 12px", borderRadius: "999px", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", color: "#e6e8df" }}>
            Усі пристрої
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", height: "30px", padding: "0 12px", borderRadius: "999px", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", color: "#e6e8df" }}>
            Виправлення
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", height: "30px", padding: "0 12px", borderRadius: "999px", fontSize: "12.5px", fontWeight: "600", background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.14)", color: "#e6e8df" }}>
            Запуск
          </span>
        </div>
        <div style={{ display: "flex", gap: "6px", marginTop: "auto", paddingTop: "24px", maxWidth: "260px" }}>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "#D2F53F" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "#D2F53F" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "#D2F53F" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "#D2F53F" }}></span>
          <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "#D2F53F" }}></span>
        </div>
      </div>
      <div style={{ position: "relative", height: "240px" }}>
        <div style={{ position: "absolute", left: "0", right: "24px", top: "0", bottom: "0", borderRadius: "16px", background: "#f3efe9", overflow: "hidden", border: "1px solid rgba(255,255,255,.4)", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "16px", padding: "0 16px 72px", boxSizing: "border-box" }}>
          <div style={{ position: "absolute", left: "0", right: "0", top: "0", display: "flex", alignItems: "center", gap: "5px", height: "24px", padding: "0 10px", background: "#ffffff", borderBottom: "1px solid #e4dfd5" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e5c1b8" }}></span>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#e8d7a4" }}></span>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#c6dcae" }}></span>
            <span style={{ marginLeft: "8px", fontSize: "9px", color: "#8b8e85" }}>
              тестування
            </span>
          </div>
          <div style={{ position: "absolute", left: "16px", right: "16px", top: "38px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: "10px", fontWeight: "700", color: "#121611" }}>
                Сценарії перевірено
              </span>
              <span style={{ display: "flex", gap: "4px" }}>
                <span style={{ height: "16px", padding: "0 6px", borderRadius: "8px", background: "#ffffff", border: "1px solid #e4dfd5", fontSize: "8px", fontWeight: "600", lineHeight: "14px", color: "#55584f", boxSizing: "border-box" }}>
                  Форми
                </span>
                <span style={{ height: "16px", padding: "0 6px", borderRadius: "8px", background: "#ffffff", border: "1px solid #e4dfd5", fontSize: "8px", fontWeight: "600", lineHeight: "14px", color: "#55584f", boxSizing: "border-box" }}>
                  Швидкість
                </span>
              </span>
            </div>
            <span style={{ display: "block", height: "5px", borderRadius: "3px", background: "#D2F53F" }}></span>
          </div>
          <div style={{ position: "relative", width: "108px", height: "68px", borderRadius: "6px", background: "#ffffff", border: "2px solid #121611", boxSizing: "border-box" }}>
            <div style={{ position: "absolute", inset: "6px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ width: "50%", height: "5px", borderRadius: "3px", background: "#121611" }}></span>
              <span style={{ width: "80%", height: "4px", borderRadius: "2px", background: "rgba(18,22,17,.14)" }}></span>
              <span style={{ width: "62%", height: "4px", borderRadius: "2px", background: "rgba(18,22,17,.14)" }}></span>
              <span style={{ width: "26px", height: "9px", borderRadius: "5px", background: "#D2F53F", marginTop: "3px" }}></span>
            </div>
            <span style={{ position: "absolute", left: "-9px", right: "-9px", bottom: "-8px", height: "5px", borderRadius: "0 0 4px 4px", background: "#121611" }}></span>
            <span style={{ position: "absolute", left: "50%", bottom: "-24px", transform: "translateX(-50%)", fontSize: "9px", fontWeight: "600", color: "#55584f", whiteSpace: "nowrap" }}>
              Десктоп
            </span>
            <span style={{ position: "absolute", right: "-8px", top: "-8px", width: "20px", height: "20px", borderRadius: "50%", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
          </div>
          <div style={{ position: "relative", width: "52px", height: "70px", borderRadius: "8px", background: "#ffffff", border: "2px solid #121611", boxSizing: "border-box" }}>
            <div style={{ position: "absolute", inset: "6px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <span style={{ width: "70%", height: "5px", borderRadius: "3px", background: "#121611" }}></span>
              <span style={{ width: "100%", height: "4px", borderRadius: "2px", background: "rgba(18,22,17,.14)" }}></span>
              <span style={{ width: "100%", height: "16px", borderRadius: "4px", background: "#E6E8DF" }}></span>
              <span style={{ width: "20px", height: "8px", borderRadius: "4px", background: "#D2F53F" }}></span>
            </div>
            <span style={{ position: "absolute", left: "50%", bottom: "-19px", transform: "translateX(-50%)", fontSize: "9px", fontWeight: "600", color: "#55584f", whiteSpace: "nowrap" }}>
              Планшет
            </span>
            <span style={{ position: "absolute", right: "-8px", top: "-8px", width: "20px", height: "20px", borderRadius: "50%", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
          </div>
          <div style={{ position: "relative", width: "30px", height: "54px", borderRadius: "7px", background: "#ffffff", border: "2px solid #121611", boxSizing: "border-box" }}>
            <div style={{ position: "absolute", inset: "5px 4px", display: "flex", flexDirection: "column", alignItems: "center", gap: "3px" }}>
              <span style={{ width: "8px", height: "2px", borderRadius: "1px", background: "#121611" }}></span>
              <span style={{ width: "100%", height: "4px", borderRadius: "2px", background: "#121611", marginTop: "2px" }}></span>
              <span style={{ width: "100%", height: "3px", borderRadius: "2px", background: "rgba(18,22,17,.14)" }}></span>
              <span style={{ width: "100%", height: "3px", borderRadius: "2px", background: "rgba(18,22,17,.14)" }}></span>
              <span style={{ width: "100%", height: "6px", borderRadius: "3px", background: "#D2F53F", marginTop: "2px" }}></span>
            </div>
            <span style={{ position: "absolute", left: "50%", bottom: "-19px", transform: "translateX(-50%)", fontSize: "9px", fontWeight: "600", color: "#55584f", whiteSpace: "nowrap" }}>
              Телефон
            </span>
            <span style={{ position: "absolute", right: "-8px", top: "-8px", width: "20px", height: "20px", borderRadius: "50%", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </span>
          </div>
        </div>
        <span style={{ position: "absolute", right: "0", bottom: "-10px", display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px 8px 8px", borderRadius: "14px", background: "rgba(20,26,20,.88)", border: "1px solid rgba(255,255,255,.18)", backdropFilter: "blur(12px)" }}>
          <span style={{ width: "24px", height: "24px", borderRadius: "8px", background: "#D2F53F", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}>
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <span style={{ fontSize: "11px", fontWeight: "700", color: "#ffffff", lineHeight: "1.2" }}>
            Готово до&nbsp;запуску
            <br />
            <span style={{ fontWeight: "500", color: "#c9ccc4" }}>
              перевірено на&nbsp;всіх пристроях
            </span>
          </span>
        </span>
      </div>
    </div>
  ),
];
