import Privacy, { meta } from "@/components/pages/Privacy";
import { getT } from "@/lib/i18n-server";

export const metadata = meta("ru");

export default function Page() {
  return <Privacy t={getT("ru")} />;
}
