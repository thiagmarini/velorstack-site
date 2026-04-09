import Navbar from "@/components/Navbar";
import { NavMenu } from "@/components/NavMenu";
import MouseGlow from "@/components/MouseGlow";
import ScrollBlur from "@/components/ScrollBlur";
import AppWrapper from "@/components/AppWrapper";
import GlobalBackground from "@/components/GlobalBackground";
import HeroSection from "@/sections/HeroSection";
import AboutSection from "@/sections/AboutSection";
import CasesSection from "@/sections/CasesSection";
import ProcessSection from "@/sections/ProcessSection";
import ContactSection from "@/sections/ContactSection";
import InteractiveSection from "@/sections/InteractiveSection";
import FAQSection from "@/sections/FAQSection";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <>
      <MouseGlow />
      <ScrollBlur />
      <Navbar />
      <NavMenu />
      <AppWrapper>
        <GlobalBackground />
        <main>
          <HeroSection />
          <AboutSection />
          <CasesSection />
          <ProcessSection />
          <ContactSection />
          <InteractiveSection />
          <FAQSection />
        </main>
        <Footer />
      </AppWrapper>
    </>
  );
}
