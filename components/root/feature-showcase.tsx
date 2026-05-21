"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

import { DashboardMockup } from "@/components/root/dashboard-mockup";
import { showcaseFeatures } from "@/lib/marketing-data";
import { cn } from "@/lib/utils";

type ShowcaseItem = {
  id: string;
  overline: string;
  title: string;
  description: string;
  bullets: string[];
  mockup: "library" | "screens" | "schedules" | "overview";
};

export function FeatureShowcase({ items = showcaseFeatures }: { items?: ShowcaseItem[] }) {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl space-y-28 px-4 sm:px-6 lg:space-y-36 lg:px-8">
        {items.map((f, idx) => {
          const imageLeft = idx % 2 === 0;
          return (
            <div
              key={f.id}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <motion.div
                initial={{ opacity: 0, x: imageLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className={cn(
                  "relative",
                  imageLeft ? "lg:order-first" : "lg:order-last"
                )}
              >
                <div className="absolute -inset-4 rounded-3xl bg-linear-to-br from-indigo-500/10 to-violet-500/10 blur-2xl" />
                <div className="relative transition-transform duration-500 hover:-translate-y-1">
                  <DashboardMockup variant={f.mockup} />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: imageLeft ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className={imageLeft ? "lg:order-last" : "lg:order-first"}
              >
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-400">
                  {f.overline}
                </p>
                <h3 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {f.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-400">
                  {f.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {f.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15">
                        <Check className="h-3 w-3 text-emerald-400" strokeWidth={2.5} />
                      </span>
                      <span className="text-sm text-slate-300">{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
