import Home from "@/components/pages/Home";
import { getT } from "@/lib/i18n-server";
import { alternates } from "@/lib/meta";

export const metadata = { alternates: alternates("/", "pl") };

export default function Page() {
  return <Home t={getT("pl")} />;
}
