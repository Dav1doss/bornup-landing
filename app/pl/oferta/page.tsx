import Offer, { meta } from "@/components/pages/Offer";
import { getT } from "@/lib/i18n-server";

export const metadata = meta("pl");

export default function Page() {
  return <Offer t={getT("pl")} />;
}
