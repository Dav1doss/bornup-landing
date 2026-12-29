import type { T } from "@/lib/i18n";
import ReviewsNav from "../ReviewsNav";
const BANNERS = "Банери та креативи для реклами";
const CARDS = "Дизайн візиток";
// Real client reviews of the founder's own design orders (not of websites or the studio): keep the wording,
// show nicknames only, no invented names, jobs or photos, no link to the marketplace.
const REVIEWS = [
  { nick: "bert111", order: BANNERS, text: "«…Наполегливо рекомендую цю людину. Завжди приємно спілкуватися, не доводиться витягувати жодної інформації. Одним словом, майстер своєї справи!»" },
  { nick: "yuri-com", order: BANNERS, text: "«Дуже ввічлива й приємна людина! Якість роботи на висоті, перевершила мої очікування! Вніс правки вже після здачі замовлення! Дякую, Давиде, успіхів, звертатимуся ще!»" },
  { nick: "Prostoorg", order: BANNERS, text: "«Чудова робота! Дуже точне влучання в настрій. Рекомендую як відповідального та креативного виконавця. Приємно мати з вами справу!»" },
  { nick: "SoboR", order: BANNERS, text: "«Роботу виконано ідеально, раджу. Людина справді знає свою справу, одразу зрозумів, що потрібно, без правок. Працюватиму тільки з ним. Дякую»" },
  { nick: "Troy3", order: BANNERS, text: "«Дуже подобається результат, кілька варіантів, обидва класні, дуже швидко та якісно. Комунікація на кожному етапі, одну правку внесено швидко та якісно. Однозначно рекомендую цього виконавця всім!»" },
  { nick: "GoldenShave", order: BANNERS, text: "«Давно працюю з Давидом, і якщо ви шукаєте професіонала, який обіцяє зробити все вчасно, то ви його знайшли! Рекомендую і раджу :)»" },
  { nick: "l_ucky", order: BANNERS, text: "«Дякую за швидке й вчасне виконання замовлення! Усі прохання враховано, завжди на звʼязку, загалом молодець! Рекомендую!»" },
  { nick: "avnasty87", order: BANNERS, text: "«Дуже швидко та якісно виконав замовлення! Результат приємно здивував. Зʼясував усі деталі та швидко взявся до роботи. Усе супер! Велике дякую! Звертатимуся ще.»" },
  { nick: "Toriador", order: CARDS, text: "«Дуже приємний у спілкуванні й чудовий виконавець! Усе зроблено за техзавданням. Вийшло дуже швидко та якісно! Велике дякую! :)»" },
  { nick: "denisstruhins", order: CARDS, text: "«Швидко, якісно, урахував усі побажання. А ще дуже приємний у спілкуванні. Дуже рекомендую цього спеціаліста!»" },
  { nick: "center-vos-zap", order: BANNERS, text: "«Дякую за миттєве виконання замовлення! Одразу запропонував кілька варіантів, не поскупився. Усе обговорили й дійшли спільного розуміння!»" },
  { nick: "ZaitcevMedia", order: BANNERS, text: "«Дуже приємно працювати з цим виконавцем. Усе зроблено вчасно, усі побажання враховано. Завжди раджу працювати з ним.»" },
];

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
          <p className="rev-lead">{t("Відгуки клієнтів про дизайн-роботи Давида, засновника BornUp.")}</p>
        </div>
        <div className="rev-nav" style={{ display: "flex", gap: "12px" }}>
          <button type="button" className="rb" data-dir="-1" aria-label={t("Попередній відгук")} style={{ width: "52px", height: "52px", padding: 0, background: "transparent", cursor: "pointer", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "1.5px solid rgba(255,255,255,.4)", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "20px", color: "#ffffff" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}><path d="m15 18-6-6 6-6" /></svg></button>
          <div className="rev-dots" aria-hidden="true">{REVIEWS.map((_, i) => <span key={i} className={i ? undefined : "is-on"} />)}</div>
          <button type="button" className="rb" data-dir="1" aria-label={t("Наступний відгук")} style={{ width: "52px", height: "52px", padding: 0, background: "transparent", cursor: "pointer", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "1.5px solid rgba(255,255,255,.4)", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "20px", color: "#ffffff" }}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ display: "block" }}><path d="m9 18 6-6-6-6" /></svg></button>
        </div>
      </div>
      <div className="rev-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", marginTop: "64px" }}>
        {REVIEWS.map(({ nick, order, text }) => (
          <figure key={nick} className="rev-card" style={{ margin: "0", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "0", padding: "28px 30px", borderRadius: "24px", background: "linear-gradient(160deg, rgba(255,255,255,.10) 0%, rgba(255,255,255,.03) 100%)", border: "1px solid rgba(255,255,255,.14)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.14)", boxSizing: "border-box" }}>
            <div>
              <blockquote style={{ margin: "0", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "17px", lineHeight: "27px", fontWeight: "600", letterSpacing: "-0.01em", color: "#ffffff" }}>
                {t(text)}
              </blockquote>
            </div>
            <figcaption style={{ display: "flex", alignItems: "center", gap: "14px", marginTop: "24px" }}>
              <span style={{ flex: "none", width: "48px", height: "48px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.1)", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "800", color: "#ffffff" }}>
                {nick[0].toUpperCase()}
              </span>
              <span>
                <b style={{ display: "block", fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "16px", fontWeight: "700", color: "#ffffff" }}>
                  {nick}
                </b>
                <span style={{ fontFamily: "'Montserrat', 'Onest', sans-serif", fontSize: "14px", fontWeight: "500", color: "#b9bdb3" }}>
                  {t(order)}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    <ReviewsNav />
    </section>
  );
}
