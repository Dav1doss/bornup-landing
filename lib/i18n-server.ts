import ru from "@/i18n/ru.json";
import en from "@/i18n/en.json";
import pl from "@/i18n/pl.json";
import de from "@/i18n/de.json";
import ruPages from "@/i18n/ru.pages.json";
import enPages from "@/i18n/en.pages.json";
import plPages from "@/i18n/pl.pages.json";
import dePages from "@/i18n/de.pages.json";
import { makeT, type Dict, type Lang } from "./i18n";

/** Sent to the browser for the interactive parts. */
export const CLIENT_DICT: Record<Lang, Dict> = { uk: {}, ru, en, pl, de };
/** Legal pages, SEO text and metadata stay on the server. */
const ALL: Record<Lang, Dict> = { uk: {}, ru: { ...ru, ...ruPages }, en: { ...en, ...enPages }, pl: { ...pl, ...plPages }, de: { ...de, ...dePages } };

export const getT = (lang: Lang) => makeT(lang, ALL[lang]);
