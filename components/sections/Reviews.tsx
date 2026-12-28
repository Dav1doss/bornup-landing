import type { T } from "@/lib/i18n";
import ReviewsWall from "../ReviewsWall";
import { REVIEWS, type Review } from "../reviews-data";

// «Відгуки»: a wall of cards (canvas «Ітерація 4 · Відгуки», variant A). Styles: «Reviews wall» at the end of app/interactions.css.
const BAR_W = [96, 88, 100, 92, 74, 97, 85, 60, 94, 79];
const LAST_W = [46, 62, 38, 70];

function Placeholder({ lines, seed, t }: { lines: number; seed: number; t: T }) {
  const n = Math.max(1, Math.round(lines * 1.7));
  const keyLine = n > 1 ? 1 : -1;
  return (
    <span className="rw-ph">
      <span className="rw-ph__label">{t("[Текст відгуку]")}</span>
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className="rw-ph__line" aria-hidden="true">
          {i === keyLine ? (
            <>
              <span className="rw-ph__key">{t("[Ключова фраза]")}</span>
              <span className="rw-ph__bar" style={{ flex: 1 }} />
            </>
          ) : (
            <span className="rw-ph__bar" style={{ width: `${i < n - 1 ? BAR_W[(i + seed) % BAR_W.length] : LAST_W[seed % 4]}%` }} />
          )}
        </span>
      ))}
    </span>
  );
}

function Text({ r }: { r: Review }) {
  const s = r.text!;
  const at = r.highlight ? s.indexOf(r.highlight) : -1;
  if (at < 0) return <>{s}</>;
  return (
    <>
      {s.slice(0, at)}
      <mark className="rw-mark">{r.highlight}</mark>
      {s.slice(at + r.highlight!.length)}
    </>
  );
}

export default function Reviews({ t }: { t: T }) {
  return (
    <section className="sec rw" id="reviews">
      <div aria-hidden="true" className="rw__grid-bg" />
      <div aria-hidden="true" className="rw__glow" />
      <div className="rw-head">
        <h2 className="h2x">{t.rich("Добра робота.<0/><1>Міцні партнерства.</1>", [<br />, <span />])}</h2>
        <p className="rw-lead">{t("Що кажуть замовники, з якими Давид працював особисто.")}</p>
      </div>
      <ReviewsWall all={t("Показати всі відгуки")} short={t("Показати ще")} less={t("Згорнути")}>
        {REVIEWS.map((r, i) => (
          <figure key={i} className="rw-card">
            <span className="rw-card__top">
              <span aria-hidden="true" className="rw-card__q">“</span>
              {r.freelance && <span className="rw-tag">{t("До BornUp Studio")}</span>}
            </span>
            <blockquote className="rw-card__text">{r.text ? <Text r={r} /> : <Placeholder lines={r.lines} seed={i} t={t} />}</blockquote>
            <figcaption className="rw-who">
              <span className="rw-who__ava" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
              </span>
              <span className="rw-who__txt">
                <b>{r.client || t("[Замовник]")}</b>
                <span>{r.project || t("[Тип проєкту]")} · {r.year || t("[Рік]")}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </ReviewsWall>
      <div className="rw-foot">
        <p>{t("Відгуки про роботу засновника на фрілансі до створення BornUp Studio. Перекладено з мови оригіналу.")}</p>
        <a className="btn-lime rw-cta" href="#contact">
          <span>{t("Обговорити проєкт")}</span>
          <span className="rw-cta__dot">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7" /><path d="M8 7h9v9" /></svg>
          </span>
        </a>
      </div>
    </section>
  );
}
