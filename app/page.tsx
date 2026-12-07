import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { GsapAnimator } from "@/components/GsapAnimator";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { QuoteProvider } from "@/components/QuoteContext";
import { QuoteSection } from "@/components/QuoteSection";
import { Reviews } from "@/components/Reviews";
import { ScrollRoadPath } from "@/components/ScrollRoadPath";
import { Services } from "@/components/Services";
import { StatsBand } from "@/components/StatsBand";
import { TopStrip } from "@/components/TopStrip";
import { TrustBand } from "@/components/TrustBand";
import { WhatsAppFab } from "@/components/WhatsAppFab";

export default function HomePage() {
  return (
    <>
      <GsapAnimator />
      <TopStrip />
      <Header />
      <QuoteProvider>
        <main id="top" className="relative">
          <ScrollRoadPath />
          <Hero />
          <StatsBand />
          <TrustBand />
          <Services />
          <HowItWorks />
          <Reviews />
          <Faq />
          <QuoteSection />
          <CtaBand />
        </main>
      </QuoteProvider>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
