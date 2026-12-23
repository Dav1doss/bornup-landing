import type { MetadataRoute } from "next";
import { LANGS, localePath } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

const PAGES = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/oferta", changeFrequency: "yearly", priority: 0.3 },
  { path: "/rekvizyty", changeFrequency: "yearly", priority: 0.2 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PAGES.flatMap(({ path, changeFrequency, priority }) => {
    const languages = Object.fromEntries(LANGS.map((l) => [l.code, SITE_URL + localePath(path, l.code)]));
    return LANGS.map((l) => ({ url: languages[l.code], lastModified: now, changeFrequency, priority, alternates: { languages } }));
  });
}
