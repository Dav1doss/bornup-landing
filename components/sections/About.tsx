import type { T } from "@/lib/i18n";
// Generated from the BornUp design canvas by tools/html2jsx.py, then edited by hand.
import { Children, type ReactElement } from "react";

/** Direction chips: each opens the lead popup with its own copy (`data-topic`). */
const chips = (t: T) => (
    <>
      <a href="#contact" className="dir-chip" data-topic="strategy" data-service={"Новий продукт"} style={{ "--i": "0", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        <span className="dir-chip__ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></svg></span>
        {t("Продуктова стратегія")}
      </a>
      <a href="#contact" className="dir-chip" data-topic="uiux" data-service={"UI/UX"} style={{ "--i": "1", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        <span className="dir-chip__ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="M2 2l7.6 7.6" /><circle cx="11" cy="11" r="2" /></svg></span>
        {t("UI/UX-дизайн")}
      </a>
      <a href="#contact" className="dir-chip" data-topic="sites" data-service={"Лендінг або\u00a0сайт"} style={{ "--i": "2", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        <span className="dir-chip__ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18" /><path d="M7 6.5h.01" /><path d="M10 6.5h.01" /></svg></span>
        {t("Вебсайти й\u00a0лендінги")}
      </a>
      <a href="#contact" className="dir-chip" data-topic="saas" data-service={"UI/UX"} style={{ "--i": "3", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        <span className="dir-chip__ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.5 19H8a5 5 0 1 1 1.4-9.8A6 6 0 0 1 20.9 11 4 4 0 0 1 17.5 19z" /></svg></span>
        {t("Вебсервіси та\u00a0SaaS")}
      </a>
      <a href="#contact" className="dir-chip" data-topic="design-system" data-service={"UI/UX"} style={{ "--i": "4", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        <span className="dir-chip__ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l9 4.5-9 4.5-9-4.5z" /><path d="M3 12l9 4.5 9-4.5" /><path d="M3 16.5l9 4.5 9-4.5" /></svg></span>
        {t("Дизайн-системи")}
      </a>
      <a href="#contact" className="dir-chip" data-topic="seo" data-service={"Лендінг або\u00a0сайт"} style={{ "--i": "5", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        <span className="dir-chip__ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20V10" /><path d="M10 20V4" /><path d="M16 20v-7" /><path d="M22 20H2" /></svg></span>
        {t("SEO й\u00a0аналітика")}
      </a>
      <a href="#contact" className="dir-chip" data-topic="support" style={{ "--i": "6", position: "relative", display: "inline-flex", alignItems: "center", height: "46px", padding: "0 20px", borderRadius: "999px", background: "#ffffff", border: "1px solid #e4dfd5", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "15px", fontWeight: "600", color: "#121611", textAlign: "left" , textDecoration: "none", cursor: "pointer" }}>
        <span className="dir-chip__ico" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#121611" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.5" /><path d="M5.6 5.6l4 4" /><path d="M14.4 14.4l4 4" /><path d="M18.4 5.6l-4 4" /><path d="M9.6 14.4l-4 4" /></svg></span>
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
                  <span>{t("засновник BornUp Studio")}</span>
                </span>
              </div>
            </div>
            <div className="fd__body">
              <h2 className="fd__h2">{t.rich("Ваш проєкт веду<0/>я особисто.", [<br />])}</h2>
              <p className="fd__p">
                {t.rich("Перш ніж відкрити студію, я виконав <0>понад 200 замовлень</0> на фрілансі й працював над проєктами в компаніях. Тепер увесь цей досвід працює на ваш проєкт.", [<b />])}
              </p>
              <p className="fd__p fd__p--2">{t("Без менеджерів-посередників: ви говорите з тим, хто проєктує й пише код.")}</p>
              <div className="fd__sign">
                <a href="#contact" className="btn-dark fd__btn">
                  <span>{t("Обговорити проєкт")}</span>
                  <span className="btn-dot">{ARROW}</span>
                </a>
              </div>
              <div className="fd__facts">
                <div className="fd__fact"><b>200+</b><span>{t("замовлень на фрілансі до BornUp Studio")}</span></div>
                <div className="fd__fact"><b>6+</b><span>{t("років комерційного досвіду")}</span></div>
                <div className="fd__fact fd__fact--dark"><b>1</b><span>{t("людина від брифу до запуску")}</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="fd-dirs" aria-labelledby="dirs-title">
        <h2 id="dirs-title" className="fd-dirs__h2">{t("З чим я працюю")}</h2>
        <div className="about__dirs">
          <div className="about__all" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>{ALL}</div>
          {/* phones: two lines moving in opposite directions */}
          <div className="about__lines">
            <Line chips={ALL.slice(0, 4)} />
            <Line chips={ALL.slice(4)} back />
          </div>
        </div>
      </section>
    </div>
  );
}
