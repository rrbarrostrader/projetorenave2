import { useCallback, useEffect, useState } from "react";
import TopBanner from "@/components/TopBanner";
import HeroSection from "@/components/HeroSection";
import DemoCarousel from "@/components/DemoCarousel";
import WhatYouFindSection from "@/components/WhatYouFindSection";
import IdealForYouSection from "@/components/IdealForYouSection";
import WhatYouGetSection from "@/components/WhatYouGetSection";
import BonusSection from "@/components/BonusSection";
import PricingSection from "@/components/PricingSection";
import GuaranteeSection from "@/components/GuaranteeSection";
import HowToAccessSection from "@/components/HowToAccessSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import UpsellModal from "@/components/UpsellModal";
import ExitOfferModal from "@/components/ExitOfferModal";
import ScrollOfferNudge from "@/components/ScrollOfferNudge";
import { trackViewContent } from "@/lib/tracking";

const Index = () => {
  const [isUpsellOpen, setIsUpsellOpen] = useState(false);

  useEffect(() => {
    trackViewContent(67.9);
  }, []);
  const [isExitOfferOpen, setIsExitOfferOpen] = useState(false);

  const handleOpenUpsell = useCallback(() => {
    setIsUpsellOpen(true);
  }, []);

  const handleCloseUpsell = useCallback(() => {
    setIsUpsellOpen(false);
  }, []);

  const handleOpenExitOffer = useCallback(() => {
    setIsExitOfferOpen(true);
  }, []);

  const handleCloseExitOffer = useCallback(() => {
    setIsExitOfferOpen(false);
  }, []);

  return (
    <>
      <main className="min-h-screen bg-[hsl(var(--lp-ivory))] pb-24 text-[hsl(var(--lp-ink))]">
        <TopBanner />
        <HeroSection />
        <DemoCarousel />
        <WhatYouFindSection />
        <IdealForYouSection />
        <WhatYouGetSection />
        <BonusSection />
        <PricingSection onSelectBasic={handleOpenUpsell} />
        <GuaranteeSection />
        <HowToAccessSection />
        <FAQSection />
        <Footer />
      </main>

      <ScrollOfferNudge hiddenByModal={isUpsellOpen || isExitOfferOpen} />
      <UpsellModal open={isUpsellOpen} onClose={handleCloseUpsell} />
      <ExitOfferModal
        open={isExitOfferOpen}
        blocked={isUpsellOpen}
        onOpen={handleOpenExitOffer}
        onClose={handleCloseExitOffer}
      />
    </>
  );
};

export default Index;
