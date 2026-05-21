"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { GradientOrb } from "@/components/root/gradient-orb";
import { features, type FeatureTone } from "@/lib/marketing-data";
import { cn } from "@/lib/utils";

const toneStyles: Record<FeatureTone, { wrap: string; icon: string; link: string }> = {
  blue: {
    wrap: "bg-blue-500/10",
    icon: "text-blue-400",
    link: "text-blue-400 hover:text-blue-300",
  },
  violet: {
    wrap: "bg-violet-500/10",
    icon: "text-violet-400",
    link: "text-violet-400 hover:text-violet-300",
  },
  emerald: {
    wrap: "bg-emerald-500/10",
    icon: "text-emerald-400",
    link: "text-emerald-400 hover:text-emerald-300",
  },
  amber: {
    wrap: "bg-amber-500/10",
    icon: "text-amber-400",
    link: "text-amber-400 hover:text-amber-300",
  },
  pink: {
    wrap: "bg-pink-500/10",
    icon: "text-pink-400",
    link: "text-pink-400 hover:text-pink-300",
  },
  cyan: {
    wrap: "bg-cyan-500/10",
    icon: "text-cyan-400",
    link: "text-cyan-400 hover:text-cyan-300",
  },
};

export function FeaturesGrid() {
  return (
    <section className="relative isolate py-24 sm:py-32">
      <GradientOrb tone="indigo" size={500} className="-left-40 top-20" />
      <GradientOrb tone="violet" size={500} className="-right-40 bottom-20" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-400">
            Features
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Everything you need to manage
            <br className="hidden sm:block" />
            <span className="bg-linear-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              {" "}digital signage at scale.
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Six features that replace five tools. Built on a single, unified platform.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => {
            const styles = toneStyles[feature.tone];
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
                }}
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-slate-900/50 p-6 transition-all duration-300 hover:border-white/10 hover:bg-slate-800/50 sm:p-8"
              >
                <div
                  className={cn(
                    "inline-flex h-11 w-11 items-center justify-center rounded-xl",
                    styles.wrap
                  )}
                >
                  <Icon className={cn("h-5 w-5", styles.icon)} strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {feature.description}
                </p>
                <Link
                  href="/features"
                  className={cn(
                    "mt-5 inline-flex items-center gap-1 text-sm font-medium transition-colors",
                    styles.link
                  )}
                >
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
