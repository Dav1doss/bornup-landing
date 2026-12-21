import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Реквізити",
  description: "Реквізити BornUp для договорів і оплати.",
  alternates: { canonical: "/rekvizyty" },
};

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

const SECTIONS: LegalSection[] = [
  {
    id: "company",
    title: "Виконавець",
    body: (
      <Rows
        rows={[
          ["Назва", LEGAL.owner],
          ["РНОКПП", LEGAL.taxId],
          ["Система оподаткування", `Єдиний податок, ${LEGAL.taxGroup}`],
          ["Адреса", LEGAL.address],
        ]}
      />
    ),
  },
  {
    id: "bank",
    title: "Банківські реквізити",
    body: (
      <Rows
        rows={[
          ["IBAN", <span key="iban" className="legal__mono">{LEGAL.iban}</span>],
          ["Банк", LEGAL.bank],
          ["МФО", LEGAL.mfo],
          ["Валюта рахунку", "UAH"],
        ]}
      />
    ),
  },
  {
    id: "contacts",
    title: "Контакти",
    body: (
      <Rows
        rows={[
          ["Email", <a key="m" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>],
          ["Телефон", <a key="t" href={`tel:${LEGAL.phone.replace(/\s/g, "")}`}>{LEGAL.phone}</a>],
          ["Telegram", <a key="tg" href="https://t.me/bornup">@bornup</a>],
        ]}
      />
    ),
  },
];

export default function Requisites() {
  return (
    <LegalPage
      title="Реквізити"
      lead={<>Дані для договору й&nbsp;оплати. Послуги надаються на&nbsp;умовах <a href="/oferta">публічної оферти</a>.</>}
      updated={LEGAL.updated}
      sections={SECTIONS}
      toc={false}
    />
  );
}
