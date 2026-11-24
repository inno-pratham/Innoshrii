import HeroSection from "@/components/home/HeroSection";
import DeploymentsSection from "@/components/home/DeploymentsSection";
import ProductsSliderSection from "@/components/home/ProductsSliderSection";
import CtaCardSection from "@/components/home/CtaCardSection";
import PlatformCapabilities from "@/components/home/PlatformCapabilities";
import AdvantageSection from "@/components/home/AdvantageSection";
import IndustriesSection from "@/components/home/IndustriesSection";
import GlobalFootprint from "@/components/home/GlobalFootprint";
import CaseStudies from "@/components/home/CaseStudies";
import FaqSection from "@/components/home/FaqSection";
import JoinTeamSection from "@/components/home/JoinTeamSection";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section (Figma Frame 15) */}
      <HeroSection />

      {/* 2. Products Vertical Slider Section (Figma Frame 291 / 378 / 372:4294) */}
      <ProductsSliderSection />

      {/* 3. One Platform CTA Card (Figma Frame 364) */}
      <CtaCardSection />

      {/* 4. Platform Capabilities 4 Alternating Cards (Figma Frame 343) */}
      <PlatformCapabilities />

      {/* 5. The ResilBiz-AI Advantage 4-Row Card (Figma Frame 363) */}
      <AdvantageSection />

      {/* 6. Client Logo Marquee (Moved below The ResilBiz-AI Advantage) */}
      <DeploymentsSection />

      {/* 7. Industries We Serve 6-Card Grid (Figma Frame 362) */}
      <IndustriesSection />

      {/* 8. Global Footprint & World Map (Figma Frame 337) */}
      <GlobalFootprint />

      {/* 9. Case Studies: Our Work in Action (Figma Frame 361) */}
      <CaseStudies />

      {/* 10. FAQ: Questions? We've Got You Covered (Figma Frame 198) */}
      <FaqSection />

      {/* 11. Join Our Team Section (Figma Frame 372:2557) */}
      <JoinTeamSection />
    </>
  );
}
