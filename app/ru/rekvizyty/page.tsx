import Requisites, { meta } from "@/components/pages/Requisites";
import { getT } from "@/lib/i18n-server";

export const metadata = meta("ru");

export default function Page() {
  return <Requisites t={getT("ru")} />;
}
