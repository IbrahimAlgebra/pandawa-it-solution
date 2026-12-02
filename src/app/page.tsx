import { ConsultationProvider } from "@/components/providers/ConsultationProvider";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppFloatingButton } from "@/components/layout/WhatsAppFloatingButton";
import { ContactSection } from "@/components/sections/ContactSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";

export default function Home() {
  return (
    <>
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-navy focus:shadow-lift"
      >
        Lewati ke konten utama
      </a>
      <Navbar />
      <ConsultationProvider>
        <main id="konten-utama" className="flex-1">
          <HeroSection />
          <ServicesSection />
          <WhyChooseUsSection />
          <PortfolioSection />
          <ProcessSection />
          <FAQSection />
          <ContactSection />
        </main>
      </ConsultationProvider>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  );
}
