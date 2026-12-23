import Privacy, { meta } from "@/components/pages/Privacy";
import { getT } from "@/lib/i18n-server";

export const metadata = meta("uk");

export default function Page() {
  return <Privacy t={getT("uk")} />;
}
