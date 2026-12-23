import type { Lang, T } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";
import { CONTACT_EMAIL } from "@/lib/site";

export const meta = (lang: Lang) => pageMeta(lang, "/rekvizyty", "Реквізити", "Реквізити BornUp для договорів і оплати.");

function Rows({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="legal__rows">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

const sections = (t: T): LegalSection[] => [
  {
    id: "company",
    title: t("Виконавець"),
    body: (
      <Rows
        rows={[
          [t("Назва"), t(LEGAL.owner)],
          [t("РНОКПП"), t(LEGAL.taxId)],
          [t("Система оподаткування"), `${t("Єдиний податок")}, ${t(LEGAL.taxGroup)}`],
          [t("Адреса"), t(LEGAL.address)],
        ]}
      />
    ),
  },
  {
    id: "bank",
    title: t("Банківські реквізити"),
    body: (
      <Rows
        rows={[
          ["IBAN", <span key="iban" className="legal__mono">{LEGAL.iban}</span>],
          [t("Банк"), t(LEGAL.bank)],
          [t("МФО"), t(LEGAL.mfo)],
          [t("Валюта рахунку"), "UAH"],
        ]}
      />
    ),
  },
  {
    id: "contacts",
    title: t("Контакти"),
    body: (
      <Rows
        rows={[
          ["Email", <a key="m" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>],
          [t("Телефон"), <a key="t" href={`tel:${LEGAL.phone.replace(/\s/g, "")}`}>{LEGAL.phone}</a>],
          ["Telegram", <a key="tg" href="https://t.me/bornup">@bornup</a>],
        ]}
      />
    ),
  },
];

export default function Requisites({ t }: { t: T }) {
  return (
    <LegalPage
      t={t}
      title={t("Реквізити")}
      lead={<>{t.rich("Дані для договору й\u00a0оплати. Послуги надаються на\u00a0умовах <0>публічної оферти</0>.", [<a href={t.href("/oferta")} />])}</>}
      updated={t(LEGAL.updated)}
      sections={sections(t)}
      toc={false}
    />
  );
}
