import { IndianRupee } from "lucide-react";

import { EnterpriseCta } from "@/components/root/enterprise-cta";
import { FaqAccordion } from "@/components/root/faq-accordion";
import { PageHero } from "@/components/root/page-hero";
import { PricingCards } from "@/components/root/pricing-cards";

export const metadata = {
  title: "Pricing — Rubenius",
  description:
    "Simple, transparent pricing in INR. All plans include a 14-day free trial. GST included. Cancel anytime.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow={
          <>
            <IndianRupee className="h-3 w-3" strokeWidth={2.25} />
            Pricing
          </>
        }
        title="Simple pricing."
        titleAccent="No surprises."
        description="All prices in ₹ INR. GST included. Cancel anytime. Every plan starts with a 14-day free trial."
      />

      <PricingCards withHeader={false} />

      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <EnterpriseCta />
        </div>
      </section>

      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-400">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Questions, answered.
            </h2>
            <p className="mt-4 text-base text-slate-400">
              Can&apos;t find what you&apos;re looking for? <a href="/contact" className="text-indigo-400 hover:text-indigo-300">Email us</a>.
            </p>
          </div>
          <FaqAccordion />
        </div>
      </section>
    </>
  );
}
