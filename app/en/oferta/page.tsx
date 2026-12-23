import Offer, { meta } from "@/components/pages/Offer";
import { getT } from "@/lib/i18n-server";

export const metadata = meta("en");

export default function Page() {
  return <Offer t={getT("en")} />;
}
