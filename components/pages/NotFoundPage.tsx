import type { T } from "@/lib/i18n";
import ServiceShell from "@/components/ServiceShell";
import StatusScreen, { PillLink } from "@/components/StatusScreen";

export default function NotFoundPage({ t }: { t: T }) {
  return (
    <ServiceShell t={t}>
      <StatusScreen
        t={t}
        code="404"
        links={false}
        title={<>{t("Такої сторінки немає")}</>}
        text={<>{t("Можливо, посилання застаріло або в\u00a0адресі є\u00a0помилка. Поверніться на\u00a0головну або розкажіть нам про свою ідею\u00a0— відповімо протягом робочого дня.")}</>}
        actions={
          <>
            <PillLink href={t.href("/")}>{t("На головну")}</PillLink>
            <PillLink href="#contact" tone="ghost">{t("Обговорити проєкт")}</PillLink>
          </>
        }
      />
    </ServiceShell>
  );
}
