import Requisites, { meta } from "@/components/pages/Requisites";
import { getT } from "@/lib/i18n-server";

export const metadata = meta("uk");

export default function Page() {
  return <Requisites t={getT("uk")} />;
}
