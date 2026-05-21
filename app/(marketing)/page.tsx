import { BrightSignHighlight } from "@/components/root/brightsign-highlight";
import { CtaSection } from "@/components/root/cta-section";
import { FeatureShowcase } from "@/components/root/feature-showcase";
import { FeaturesGrid } from "@/components/root/features-grid";
import { Hero } from "@/components/root/hero";
import { HowItWorks } from "@/components/root/how-it-works";
import { LogoCloud } from "@/components/root/logo-cloud";
import { PricingCards } from "@/components/root/pricing-cards";
import { StatsBar } from "@/components/root/stats-bar";
import { Testimonials } from "@/components/root/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoCloud />
      <FeaturesGrid />
      <FeatureShowcase />
      <StatsBar />
      <HowItWorks />
      <BrightSignHighlight />
      <PricingCards />
      <Testimonials />
      <CtaSection />
    </>
  );
}
