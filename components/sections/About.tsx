// Generated from the BornUp design canvas by tools/html2jsx.py, then edited by hand.
import { Children, type ReactElement } from "react";

/** Direction chips: each opens the lead popup with its own copy (`data-topic`). */
const CHIPS = (
    <>
      <a href="#contact" className="dir-chip" data-topic="strategy" data-service={"Новий продукт"} style={{ "--i": "0", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        Продуктова стратегія
      </a>
      <a href="#contact" className="dir-chip" data-topic="uiux" data-service={"UI/UX"} style={{ "--i": "1", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        UI/UX дизайн
      </a>
      <a href="#contact" className="dir-chip" data-topic="sites" data-service={"Лендінг або\u00a0сайт"} style={{ "--i": "2", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        Вебсайти й&nbsp;лендінги
      </a>
      <a href="#contact" className="dir-chip" data-topic="saas" data-service={"UI/UX"} style={{ "--i": "3", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        Вебсервіси та&nbsp;SaaS
      </a>
      <a href="#contact" className="dir-chip" data-topic="mobile" data-service={"Мобільний застосунок"} style={{ "--i": "4", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        Мобільні застосунки
      </a>
      <a href="#contact" className="dir-chip" data-topic="design-system" data-service={"UI/UX"} style={{ "--i": "5", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        Дизайн-системи
      </a>
      <a href="#contact" className="dir-chip" data-topic="branding" data-service={"Аудит і\u00a0брендинг"} style={{ "--i": "6", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        Брендинг
      </a>
      <a href="#contact" className="dir-chip" data-topic="seo" data-service={"Лендінг або\u00a0сайт"} style={{ "--i": "7", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        SEO й&nbsp;аналітика
      </a>
      <a href="#contact" className="dir-chip" data-topic="support" style={{ "--i": "8", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        Підтримка після запуску
      </a>
    </>
);
const ALL = Children.toArray((CHIPS as ReactElement<{ children: ReactElement[] }>).props.children);

/** Phones: one endless line; the second, hidden-from-AT copy makes the loop seamless. */
function Line({ chips, back = false }: { chips: typeof ALL; back?: boolean }) {
  return (
    <div className={`about__track${back ? " about__track--back" : ""}`}>
      <div className="about__set">{chips}</div>
      <div className="about__set" aria-hidden="true" inert>{chips}</div>
    </div>
  );
}

export default function About() {
  return (
    <div data-dc-group="" style={{ boxSizing: "border-box" }}>
      <section className="about" id="about" style={{ position: "relative", boxSizing: "border-box", width: "auto", margin: "69px 96px 0", padding: "120px 72px", backgroundColor: "#ffffff", borderRadius: "64px", paddingTop: "80px", paddingBottom: "80px", overflow: "hidden", isolation: "isolate" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: "0", zIndex: "-1", backgroundImage: "linear-gradient(rgba(18,22,17,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(18,22,17,.07) 1px, transparent 1px)", backgroundSize: "80px 80px", backgroundPosition: "39px 39px", WebkitMaskImage: "radial-gradient(60% 65% at 0% 80%, #000 0%, transparent 75%)", maskImage: "radial-gradient(60% 65% at 0% 80%, #000 0%, transparent 75%)", pointerEvents: "none" }}></div>
        <div className="about__plate" style={{ position: "relative", overflow: "hidden", background: "rgba(255,255,255,.72)", border: "1px solid rgba(255,255,255,.95)", padding: "72px 72px 64px", paddingRight: "0px", paddingLeft: "0px", paddingTop: "0px", paddingBottom: "0px", height: "385px", textAlign: "left" }}>
          <div className="about__row" data-dc-group="" style={{ boxSizing: "border-box", display: "flex", justifyContent: "space-between" }}>
            <div style={{ position: "relative" }}>
              <h2 className="about__h2" style={{ margin: "0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "54px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.035em", color: "#121611", textAlign: "left" }}>
                Не просто підрядник,
                <br />
                а&nbsp;надійний партнер.
              </h2>
              <p className="about__p" style={{ margin: "28px 0 0", maxWidth: "820px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "18px", lineHeight: "30px", fontWeight: "500", color: "#33362f", textAlign: "left" }}>
                Ми&nbsp;
                <b style={{ color: "#121611" }}>
                  занурюємося у&nbsp;ваш бізнес
                </b>
                , проєктуємо інтерфейси,{" "}
                <br />
                пишемо <br className="only-phone" />код і&nbsp;
                <b style={{ color: "#121611" }}>
                  залишаємося поруч після релізу
                </b>
                , щоб продукт ріс разом із&nbsp;вами.
              </p>
            </div>
            <img className="about__logo" src="/img/logo.svg" alt="BornUp" style={{ display: "block", width: "250px", height: "90px", opacity: "1" }} />
          </div>
          <div className="about__dirs" style={{ position: "relative", marginTop: "68px" }}>
            <div className="about__all" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>{ALL}</div>
            {/* phones: two lines moving in opposite directions */}
            <div className="about__lines">
              <Line chips={ALL.slice(0, 5)} />
              <Line chips={ALL.slice(5)} back />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
