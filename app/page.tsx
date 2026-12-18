import { PopupProvider } from "@/components/Popup";
import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Cases from "@/components/sections/Cases";
import CtaCases from "@/components/sections/CtaCases";
import Process from "@/components/sections/Process";
import Reviews from "@/components/sections/Reviews";
import Faq from "@/components/sections/Faq";
import Start from "@/components/sections/Start";
import Seo from "@/components/sections/Seo";
import Footer from "@/components/sections/Footer";

const F = "'Montserrat', 'Onest', sans-serif";

export default function Home() {
  return (
    <PopupProvider>
      <SiteHeader />
      <div className="page" style={{ background: "#f3efe9", fontFamily: F, color: "#121611" }}>
        <Hero />
        <main style={{ borderRadius: 64 }}>
          <About />
          <Services />
          <Cases />
          <CtaCases />
          <Process />
          <Reviews />
          <Faq />
          <Start />
          <Seo />
        </main>
        <Footer />
      </div>
    </PopupProvider>
  );
}
