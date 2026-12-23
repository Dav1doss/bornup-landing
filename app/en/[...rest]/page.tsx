import { notFound } from "next/navigation";
import { getT } from "@/lib/i18n-server";

export const metadata = { title: getT("en")("Сторінку не знайдено"), robots: { index: false } };

/** Unknown addresses: the 404 page in the language of the section. */
export default function Page() {
  notFound();
}
