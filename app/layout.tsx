import type { Metadata, Viewport } from "next";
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

export const metadata: Metadata = {
  title: "BornUp — від ідеї до живого сайту",
  description:
    "BornUp проєктує й розробляє сайти та цифрові продукти під ключ: стратегія, клікабельний прототип за 24 години, дизайн, код і запуск.",
  openGraph: { title: "BornUp — від ідеї до живого сайту", locale: "uk_UA", type: "website" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f3efe9" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
