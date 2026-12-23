import NotFoundPage from "@/components/pages/NotFoundPage";
import { getT } from "@/lib/i18n-server";

export default function NotFound() {
  return <NotFoundPage t={getT("ru")} />;
}
