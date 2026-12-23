import type { T } from "@/lib/i18n";
import SiteHeader from "./SiteHeader";
import Footer from "./sections/Footer";

/** Header + sand page + footer, shared by 404, error and legal pages. */
export default function ServiceShell({ t, children }: { t: T; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <div className="page svc-page">
        <main className="svc-main">{children}</main>
      </div>
      <Footer t={t} />
    </>
  );
}
