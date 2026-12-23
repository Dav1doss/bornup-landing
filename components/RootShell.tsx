import { CLIENT_DICT } from "@/lib/i18n-server";
import type { Lang } from "@/lib/i18n";
import LangProvider from "./LangProvider";
import { PopupProvider } from "./Popup";
import "@/app/styles";

/** <html> shared by the root layouts: app/(uk), app/ru, app/en, app/pl and app/de. */
export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <body>
        <LangProvider lang={lang} dict={CLIENT_DICT[lang]}>
          <PopupProvider>{children}</PopupProvider>
        </LangProvider>
      </body>
    </html>
  );
}
