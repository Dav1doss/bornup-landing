"use client";

import { useT } from "@/components/LangProvider";
import { useEffect } from "react";
import ServiceShell from "@/components/ServiceShell";
import StatusScreen, { PillButton, PillLink } from "@/components/StatusScreen";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useT();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ServiceShell t={t}>
      <StatusScreen
        t={t}
        code="500"
        title={<>{t("Щось пішло не\u00a0так")}</>}
        text={<>{t("Сторінка не\u00a0завантажилась через збій на\u00a0нашому боці. Спробуйте ще раз за\u00a0хвилину\u00a0— або напишіть нам на\u00a0hello@bornup.com.")}</>}
        actions={
          <>
            <PillButton onClick={reset}>{t("Спробувати ще раз")}</PillButton>
            <PillLink href={t.href("/")} tone="ghost">{t("На головну")}</PillLink>
          </>
        }
        links={false}
      />
    </ServiceShell>
  );
}
