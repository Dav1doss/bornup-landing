import Home from "@/components/pages/Home";
import { getT } from "@/lib/i18n-server";
import { alternates } from "@/lib/meta";

export const metadata = { alternates: alternates("/", "ru") };

export default function Page() {
  return <Home t={getT("ru")} />;
}
