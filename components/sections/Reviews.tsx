import type { T } from "@/lib/i18n";
import { REVIEWS } from "../reviews-data";

// «Відгуки»: a wall of cards (canvas «Ітерація 4 · Відгуки», variant A). Styles: «Reviews wall» at the end of app/interactions.css.
const COLS = [0, 1, 2].map((c) => REVIEWS.map((r, i) => ({ r, i })).filter(({ i }) => i % 3 === c));

export default function Reviews({ t }: { t: T }) {
  return (
    <section className="sec rw" id="reviews">
      <div aria-hidden="true" className="rw__grid-bg" />
      <div aria-hidden="true" className="rw__glow" />
      <div className="rw-head">
        <h2 className="h2x">{t.rich("Добра робота.<0/><1>Міцні партнерства.</1>", [<br />, <span />])}</h2>
        <p className="rw-lead">{t("Що кажуть замовники, з якими працював Давид.")}</p>
      </div>
      {/* three columns that scroll on their own: the outer ones up, the middle one down, each at its own speed;
          every column is rendered twice for a seamless loop (the copy is hidden from screen readers) */}
      <div className="rw-marquee">
        {COLS.map((col, c) => (
          <div key={c} className={`rw-col rw-col--${c}`}>
            <div className="rw-col__track">
              {[0, 1].map((k) =>
                col.map(({ r, i }) => (
              <figure key={`${c}-${k}-${i}`} className="rw-card" aria-hidden={k === 1 || undefined}>
                <span className="rw-card__top">
                  <span aria-hidden="true" className="rw-card__q">“</span>
                  {r.freelance && <span className="rw-tag">{t("До BornUp Studio")}</span>}
                </span>
                <blockquote className="rw-card__text">{t(r.text)}</blockquote>
                {r.source && <figcaption className="rw-src">{t(r.source)}</figcaption>}
                {r.client && (
                  <figcaption className="rw-who">
                    <span className="rw-who__ava" aria-hidden="true">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
                    </span>
                    <span className="rw-who__txt">
                      <b>{r.client}</b>
                    </span>
                  </figcaption>
                )}
              </figure>
                )),
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="rw-note">{t("Відгуки залишили клієнти після виконаних замовлень на фриланс-біржах. Оригінали покажемо на запит.")}</p>
    </section>
  );
}
