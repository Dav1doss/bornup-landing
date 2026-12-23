import Offer, { meta } from "@/components/pages/Offer";
import { getT } from "@/lib/i18n-server";

export const metadata = meta("de");

export default function Page() {
  return <Offer t={getT("de")} />;
}
