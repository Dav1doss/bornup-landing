import type { Metadata } from "next";
import { getT } from "./i18n-server";
import { LANGS, plain, localePath, type Lang } from "./i18n";
import { SITE_URL } from "./site";

/** Canonical address plus links to the same page in the other languages (hreflang). */
export const alternates = (path: string, lang: Lang): Metadata["alternates"] => ({
  canonical: localePath(path, lang),
  languages: { ...Object.fromEntries(LANGS.map((l) => [l.code, localePath(path, l.code)])), "x-default": path },
});

export function siteMeta(lang: Lang): Metadata {
  const tr = getT(lang);
  const t = (s: string) => plain(tr(s));
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t("Розробка сайтів під ключ — студія BornUp"), template: "%s · BornUp" },
    description: t("Створюємо лендінги, корпоративні сайти, інтернет-магазини й застосунки під ключ. Клікабельний прототип за 24 години, фіксована ціна в договорі."),
    openGraph: {
      title: t("BornUp — від ідеї до живого сайту"),
      description: t("Сайти та цифрові продукти під ключ: прототип за 24 години, дизайн, код і запуск."),
      siteName: "BornUp",
      locale: LANGS.find((l) => l.code === lang)!.locale,
      alternateLocale: LANGS.filter((l) => l.code !== lang).map((l) => l.locale),
      type: "website",
      url: localePath("/", lang),
    },
    twitter: { card: "summary_large_image" },
  };
}

export function pageMeta(lang: Lang, path: string, title: string, description: string): Metadata {
  const tr = getT(lang);
  const t = (s: string) => plain(tr(s));
  return { title: t(title), description: t(description), alternates: alternates(path, lang) };
}
