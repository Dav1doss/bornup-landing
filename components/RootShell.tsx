import { preload } from "react-dom";
import { CLIENT_DICT } from "@/lib/i18n-server";
import type { Lang } from "@/lib/i18n";
import ArrowFlow from "./ArrowFlow";
import LangProvider from "./LangProvider";
import { PopupProvider } from "./Popup";
import ToTop from "./ToTop";
import TalkFab from "./TalkFab";
import SmoothScroll from "./SmoothScroll";
import "@/app/styles";

/** The font files of the first screen, by language. */
const fonts = (lang: Lang) => (lang === "uk" || lang === "ru" ? ["cyrillic", "latin", "italic-cyrillic"] : lang === "pl" ? ["latin", "italic-latin", "polish"] : ["latin", "italic-latin"]);

/** <html> shared by the root layouts: app/(uk), app/ru, app/en, app/pl and app/de. */
export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  for (const f of fonts(lang)) preload(`/fonts/montserrat-${f}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <html lang={lang}>
      <body>
        <LangProvider lang={lang} dict={CLIENT_DICT[lang]}>
          <PopupProvider>{children}</PopupProvider>
          <ToTop />
          <TalkFab />
          <SmoothScroll />
        </LangProvider>
        <ArrowFlow />
      </body>
    </html>
  );
}
