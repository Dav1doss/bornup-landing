import type { T } from "@/lib/i18n";
import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Cases from "@/components/sections/Cases";
import CtaCases from "@/components/sections/CtaCases";
import Process from "@/components/sections/Process";
import Stack from "@/components/sections/Stack";
import Reviews from "@/components/sections/Reviews";
import Faq from "@/components/sections/Faq";
import Start from "@/components/sections/Start";
import Seo from "@/components/sections/Seo";
import Footer from "@/components/sections/Footer";

const F = "'Montserrat', 'Onest', sans-serif";

export default function Home({ t }: { t: T }) {
  return (
    <>
      <SiteHeader />
      <Hero t={t} />
      <div className="page" style={{ background: "#f3efe9", fontFamily: F, color: "#121611" }}>
        <main style={{ borderRadius: 64 }}>
          <About t={t} />
          <Services t={t} />
          <Cases t={t} />
          <CtaCases t={t} />
          <Process t={t} />
          <Stack t={t} />
          <Reviews t={t} />
          <Faq t={t} />
          <Start t={t} />
          <Seo t={t} />
        </main>
      </div>
      <Footer t={t} />
    </>
  );
}
