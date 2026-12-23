import { cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";

/**
 * Five languages. The Ukrainian text in the components is the source and the key:
 * t("Наші послуги") returns it as is on the Ukrainian site and looks up i18n/<lang>.json on the others.
 * A whole sentence is one key. Inline elements are numbered: t.rich("Ми <0>поруч</0>", [<b />]).
 */
export type Lang = "uk" | "ru" | "en" | "pl" | "de";
export type Dict = Record<string, string>;
export const LANGS: { code: Lang; short: string; name: string; locale: string }[] = [
  { code: "uk", short: "UA", name: "Українська", locale: "uk_UA" },
  { code: "ru", short: "RU", name: "Русский", locale: "ru_UA" },
  { code: "en", short: "EN", name: "English", locale: "en_US" },
  { code: "pl", short: "PL", name: "Polski", locale: "pl_PL" },
  { code: "de", short: "DE", name: "Deutsch", locale: "de_DE" },
];

export type T = {
  (text: string, vars?: Record<string, string | number>): string;
  rich: (text: string, slots: ReactNode[]) => ReactNode;
  /** The same page in the current language: "/#faq" → "/en#faq". */
  href: (path: string) => string;
  lang: Lang;
};

/** Dictionary keys have plain spaces and hyphens, so typography in the source does not matter. */
export const keyOf = (s: string) => s.replace(/\u00a0/g, " ").replace(/\u2011/g, "-").replace(/\u2060/g, "");

/** Text for titles and descriptions: without the invisible typography. */
export const plain = (s: string) => s.replace(/\u2060/g, "").replace(/\u00a0/g, " ");

export function localePath(path: string, lang: Lang) {
  if (lang === "uk" || !path.startsWith("/")) return path;
  return `/${lang}${path === "/" || path.startsWith("/#") ? path.slice(1) : path}`;
}

/** Language of an address: "/en/privacy" → "en". */
export const langOf = (path: string): Lang => (path.match(/^\/(ru|en|pl|de)(?=\/|$)/)?.[1] as Lang) ?? "uk";

const SHORT: Partial<Record<Lang, RegExp>> = {
  uk: /(^|[\s\u00a0(«>])([а-яіїєґ]{1,2}) (?=\S)/gi,
  ru: /(^|[\s\u00a0(«>])([а-яё]{1,2}) (?=\S)/gi,
  en: /(^|[\s\u00a0(“>])(a|I) (?=\S)/g,
  pl: /(^|[\s\u00a0(„>])([aiouwz]) (?=\S)/gi,
};

/** Keeps short words with the next one, dashes with the previous one, and never splits a word at its hyphen or slash. */
function typo(s: string, lang: Lang) {
  const short = SHORT[lang];
  const bound = short ? s.replace(short, "$1$2\u00a0").replace(short, "$1$2\u00a0") : s;
  return bound
    .replace(/ ([—–])/g, "\u00a0$1")
    .replace(/(\d) (?=[\p{L}%])/gu, "$1\u00a0")
    .replace(/(?<=[\p{L}\d])([-/])(?=[\p{L}\d])/gu, "$1\u2060");
}

function render(s: string, slots: ReactNode[]): ReactNode {
  const out: ReactNode[] = [];
  let i = 0;
  while (i < s.length) {
    const m = /<(\d+)(\/?)>/.exec(s.slice(i));
    if (!m) {
      out.push(s.slice(i));
      break;
    }
    if (m.index) out.push(s.slice(i, i + m.index));
    i += m.index + m[0].length;
    const slot = slots[Number(m[1])];
    if (m[2]) {
      out.push(isValidElement(slot) ? cloneElement(slot, { key: out.length }) : slot);
      continue;
    }
    const close = `</${m[1]}>`;
    const end = s.indexOf(close, i);
    out.push(cloneElement(slot as ReactElement, { key: out.length }, render(s.slice(i, end), slots)));
    i = end + close.length;
  }
  return out.length === 1 ? out[0] : out;
}

export function makeT(lang: Lang, dict: Dict): T {
  const get = (text: string) => {
    if (lang === "uk") return typo(text, lang);
    const hit = dict[keyOf(text)];
    if (hit !== undefined) return typo(hit, lang);
    if (/[А-Яа-яіїєґ]/i.test(text)) console.error(`[i18n] ${lang}: no translation for "${text}"`);
    return text;
  };
  const t = ((text, vars) => {
    const s = get(text);
    return vars ? s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k])) : s;
  }) as T;
  t.rich = (text, slots) => render(get(text), slots);
  t.href = (path) => localePath(path, lang);
  t.lang = lang;
  return t;
}
