import type { ReactNode } from "react";
import LegalToc from "./LegalToc";
import ServiceShell from "./ServiceShell";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Layout for legal pages (privacy, offer, requisites): title, lead, date, a sticky table of contents and numbered cards. */
export default function LegalPage({ title, lead, updated, sections, toc = true, tocBar = false }: { title: string; lead: ReactNode; updated: string; sections: LegalSection[]; toc?: boolean; /** phones: contents as a sticky bar instead of the list */ tocBar?: boolean }) {
  return (
    <ServiceShell>
      <article className="legal">
        <header className="legal__head">
          <h1 className="legal__title">{title}</h1>
          <p className="legal__lead">{lead}</p>
          <p className="legal__date">Оновлено {updated}</p>
        </header>
        <div className={`legal__grid${toc ? "" : " legal__grid--single"}${tocBar ? " legal__grid--bar" : ""}`}>
          {tocBar && <LegalToc items={sections.map(({ id, title }) => ({ id, title }))} />}
          {toc && (
            <nav className="legal__toc" aria-label="Зміст">
              <p>Зміст</p>
              <ol>
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>{s.title}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="legal__body">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="legal__card">
                <h2>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </h2>
                {s.body}
              </section>
            ))}
          </div>
        </div>
      </article>
    </ServiceShell>
  );
}
