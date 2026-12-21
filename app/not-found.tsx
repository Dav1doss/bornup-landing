import type { Metadata } from "next";
import ServiceShell from "@/components/ServiceShell";
import StatusScreen, { PillLink } from "@/components/StatusScreen";

export const metadata: Metadata = {
  title: "Сторінку не знайдено",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <ServiceShell>
      <StatusScreen
        code="404"
        links={false}
        title={<>Такої сторінки немає</>}
        text={<>Можливо, посилання застаріло або в&nbsp;адресі є&nbsp;помилка. Поверніться на&nbsp;головну або розкажіть нам про свою ідею&nbsp;— відповімо протягом робочого дня.</>}
        actions={
          <>
            <PillLink href="/">На головну</PillLink>
            <PillLink href="#contact" tone="ghost">Обговорити проєкт</PillLink>
          </>
        }
      />
    </ServiceShell>
  );
}
