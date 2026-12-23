import ru from "@/i18n/ru.json";
import en from "@/i18n/en.json";
import ruPages from "@/i18n/ru.pages.json";
import enPages from "@/i18n/en.pages.json";
import { makeT, type Dict, type Lang } from "./i18n";

/** Sent to the browser for the interactive parts. */
export const CLIENT_DICT: Record<Lang, Dict> = { uk: {}, ru, en };
/** Legal pages, SEO text and metadata stay on the server. */
const ALL: Record<Lang, Dict> = { uk: {}, ru: { ...ru, ...ruPages }, en: { ...en, ...enPages } };

export const getT = (lang: Lang) => makeT(lang, ALL[lang]);
