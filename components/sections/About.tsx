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
      <a href="#contact" className="dir-chip" data-topic="design-system" data-service={"UI/UX"} style={{ "--i": "4", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        {t("Дизайн-системи")}
      </a>
      <a href="#contact" className="dir-chip" data-topic="seo" data-service={"Лендінг або\u00a0сайт"} style={{ "--i": "5", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        {t("SEO й\u00a0аналітика")}
      </a>
      <a href="#contact" className="dir-chip" data-topic="support" style={{ "--i": "6", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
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

const ARROW = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}><path d="M7 17L17 7" /><path d="M8 7h9v9" /></svg>
);

/** «Ваш проєкт веду я особисто»: the founder block (canvas «Ітерація 3 · Блок засновника», variant A). Styles: «Founder block» in app/interactions.css. */
export default function About({ t }: { t: T }) {
  const ALL = Children.toArray((chips(t) as ReactElement<{ children: ReactElement[] }>).props.children);
  return (
    <div data-dc-group="" style={{ boxSizing: "border-box" }}>
      <section className="about fd" id="about">
        <div aria-hidden="true" className="fd__grid" />
        <div className="about__plate fd__plate">
          <div className="fd__row">
            <div className="fd__media">
              {/* TODO: David's photo goes here (replace the slot with <img src="/img/david.webp" …>). */}
              <div className="fd__photo" role="img" aria-label={t("Фото Давида")}>{t("Фото Давида")}</div>
              <img loading="lazy" className="fd__star" src="/img/star-s.webp" alt="" aria-hidden="true" />
              <div className="fd__name">
                <span className="fd__ava" aria-hidden="true">{t("Д")}</span>
                <span>
                  <b>{t("Давид")}</b>
                  <span>{t("засновник BornUp")}</span>
                </span>
              </div>
            </div>
            <div className="fd__body">
              <span className="fd__q" aria-hidden="true">“</span>
              <h2 className="fd__h2">{t.rich("Ваш проєкт веду<0/>я особисто.", [<br />])}</h2>
              <p className="fd__p">
                {t.rich("Я <0>Давид, засновник BornUp</0>. Перш ніж відкрити студію, я виконав <1>понад 200 замовлень</1> на фрілансі й працював над проєктами в компаніях. Тепер увесь цей досвід працює на ваш проєкт.", [<b />, <b />])}
              </p>
              <p className="fd__p fd__p--2">{t("Без менеджерів-посередників: ви говорите з тим, хто проєктує й пише код.")}</p>
              <div className="fd__sign">
                <span className="fd__sig">{t("— Давид")}</span>
                <a href="#contact" className="btn-dark fd__btn">
                  <span>{t("Обговорити проєкт")}</span>
                  <span className="btn-dot">{ARROW}</span>
                </a>
              </div>
              <div className="fd__facts">
                <div className="fd__fact"><b>200+</b><span>{t("замовлень на фрілансі до BornUp")}</span></div>
                <div className="fd__fact"><b>6+</b><span>{t("років комерційного досвіду")}</span></div>
                <div className="fd__fact fd__fact--dark"><b>1</b><span>{t("людина від брифу до запуску")}</span></div>
              </div>
            </div>
          </div>
          <div className="about__dirs fd__dirs">
            <div className="about__all" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>{ALL}</div>
            {/* phones: two lines moving in opposite directions */}
            <div className="about__lines">
              <Line chips={ALL.slice(0, 4)} />
              <Line chips={ALL.slice(4)} back />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
