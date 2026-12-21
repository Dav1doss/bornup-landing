"use client";

import { useEffect } from "react";
import ServiceShell from "@/components/ServiceShell";
import StatusScreen, { PillButton, PillLink } from "@/components/StatusScreen";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ServiceShell>
      <StatusScreen
        code="500"
        title={<>Щось пішло не&nbsp;так</>}
        text={<>Сторінка не&nbsp;завантажилась через збій на&nbsp;нашому боці. Спробуйте ще раз за&nbsp;хвилину&nbsp;— або напишіть нам на&nbsp;hello@bornup.com.</>}
        actions={
          <>
            <PillButton onClick={reset}>Спробувати ще раз</PillButton>
            <PillLink href="/" tone="ghost">На головну</PillLink>
          </>
        }
        links={false}
      />
    </ServiceShell>
  );
}
