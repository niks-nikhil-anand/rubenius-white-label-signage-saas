import { Sparkles } from "lucide-react";

import { AllFeaturesGrid } from "@/components/root/all-features-grid";
import { CtaSection } from "@/components/root/cta-section";
import { FeatureShowcase } from "@/components/root/feature-showcase";
import { PageHero } from "@/components/root/page-hero";
import { featuresPageShowcase } from "@/lib/marketing-data";

export const metadata = {
  title: "Features — Rubenius",
  description:
    "Twelve features, one unified platform. Built for teams who manage screens at scale.",
};

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow={
          <>
            <Sparkles className="h-3 w-3" strokeWidth={2.25} />
            Platform
          </>
        }
        title="Built for teams who manage screens"
        titleAccent="at scale."
        description="Twelve powerful features, all on a single platform. From your first upload to your thousandth screen — Rubenius scales with you."
      />
      <AllFeaturesGrid />
      <FeatureShowcase items={featuresPageShowcase} />
      <CtaSection />
    </>
  );
}
