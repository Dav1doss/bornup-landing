import type { T } from "@/lib/i18n";
// Generated from the BornUp design canvas by tools/html2jsx.py, then edited by hand.
import { Children, type ReactElement } from "react";

/** Direction chips: each opens the lead popup with its own copy (`data-topic`). */
const chips = (t: T) => (
    <>
      <a href="#contact" className="dir-chip" data-topic="strategy" data-service={"Новий продукт"} style={{ "--i": "0", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        {t("Продуктова стратегія")}
      </a>
      <a href="#contact" className="dir-chip" data-topic="uiux" data-service={"UI/UX"} style={{ "--i": "1", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        {t("UI/UX-дизайн")}
      </a>
      <a href="#contact" className="dir-chip" data-topic="sites" data-service={"Лендінг або\u00a0сайт"} style={{ "--i": "2", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        {t("Вебсайти й\u00a0лендінги")}
      </a>
      <a href="#contact" className="dir-chip" data-topic="saas" data-service={"UI/UX"} style={{ "--i": "3", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        {t("Вебсервіси та\u00a0SaaS")}
      </a>
      <a href="#contact" className="dir-chip" data-topic="mobile" data-service={"Мобільний застосунок"} style={{ "--i": "4", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        {t("Мобільні застосунки")}
      </a>
      <a href="#contact" className="dir-chip" data-topic="design-system" data-service={"UI/UX"} style={{ "--i": "5", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        {t("Дизайн-системи")}
      </a>
      <a href="#contact" className="dir-chip" data-topic="branding" data-service={"Аудит і\u00a0брендинг"} style={{ "--i": "6", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        {t("Брендинг")}
      </a>
      <a href="#contact" className="dir-chip" data-topic="seo" data-service={"Лендінг або\u00a0сайт"} style={{ "--i": "7", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        {t("SEO й\u00a0аналітика")}
      </a>
      <a href="#contact" className="dir-chip" data-topic="support" style={{ "--i": "8", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        {t("Підтримка після запуску")}
      </a>
    </>
);
type Chips = ReturnType<typeof Children.toArray>;

/** Phones: one endless line; the second, hidden-from-AT copy makes the loop seamless. */
function Line({ chips, back = false }: { chips: Chips; back?: boolean }) {
  return (
    <div className={`about__track${back ? " about__track--back" : ""}`}>
      <div className="about__set">{chips}</div>
      <div className="about__set" aria-hidden="true" inert>{chips}</div>
    </div>
  );
}

export default function About({ t }: { t: T }) {
  const ALL = Children.toArray((chips(t) as ReactElement<{ children: ReactElement[] }>).props.children);
  return (
    <div data-dc-group="" style={{ boxSizing: "border-box" }}>
      <section className="about" id="about" style={{ position: "relative", boxSizing: "border-box", width: "auto", margin: "69px 96px 0", padding: "120px 72px", backgroundColor: "#ffffff", borderRadius: "64px", paddingTop: "80px", paddingBottom: "80px", overflow: "hidden", isolation: "isolate" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: "0", zIndex: "-1", backgroundImage: "linear-gradient(rgba(18,22,17,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(18,22,17,.07) 1px, transparent 1px)", backgroundSize: "80px 80px", backgroundPosition: "39px 39px", WebkitMaskImage: "radial-gradient(60% 65% at 0% 80%, #000 0%, transparent 75%)", maskImage: "radial-gradient(60% 65% at 0% 80%, #000 0%, transparent 75%)", pointerEvents: "none" }}></div>
        <div className="about__plate" style={{ position: "relative", overflow: "hidden", background: "rgba(255,255,255,.72)", border: "1px solid rgba(255,255,255,.95)", padding: "72px 72px 64px", paddingRight: "0px", paddingLeft: "0px", paddingTop: "0px", paddingBottom: "0px", height: "385px", textAlign: "left" }}>
          <div className="about__row" data-dc-group="" style={{ boxSizing: "border-box", display: "flex", justifyContent: "space-between" }}>
            <div style={{ position: "relative" }}>
              <h2 className="about__h2" style={{ margin: "0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "54px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.035em", color: "#121611", textAlign: "left" }}>
                {t.rich("Не просто підрядник,<0/>а\u00a0надійний партнер.", [<br />])}
              </h2>
              <p className="about__p" style={{ margin: "28px 0 0", maxWidth: "820px", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "18px", lineHeight: "30px", fontWeight: "500", color: "#33362f", textAlign: "left" }}>
                {t.rich("Ми\u00a0<0>занурюємося у\u00a0ваш бізнес</0>, проєктуємо інтерфейси, <1/>пишемо <2/>код і\u00a0<3>залишаємося поруч після релізу</3>, щоб продукт ріс разом із\u00a0вами.", [<b style={{ color: "#121611" }} />, <br />, <br className="only-phone" />, <b style={{ color: "#121611" }} />])}
              </p>
            </div>
            <img loading="lazy" className="about__logo" src="/img/logo.svg" alt="BornUp" style={{ display: "block", width: "250px", height: "90px", opacity: "1" }} />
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
