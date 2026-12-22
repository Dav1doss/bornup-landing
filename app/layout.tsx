import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/lib/site";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "@fontsource/montserrat/900.css";
import "@fontsource/montserrat/700-italic.css";
import "@fontsource/montserrat/800-italic.css";
import "./globals.css";
import "./design.css";
import "./responsive.css";
import "./interactions.css";
import "./pages.css";
import { PopupProvider } from "@/components/Popup";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Розробка сайтів під ключ — студія BornUp", template: "%s · BornUp" },
  description:
    "Створюємо лендінги, корпоративні сайти, інтернет-магазини й застосунки під ключ. Клікабельний прототип за 24 години, фіксована ціна в договорі.",
  openGraph: { title: "BornUp — від ідеї до живого сайту", description: "Сайти та цифрові продукти під ключ: прототип за 24 години, дизайн, код і запуск.", siteName: "BornUp", locale: "uk_UA", type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f3efe9" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body>
        <PopupProvider>{children}</PopupProvider>
      </body>
    </html>
  );
}
