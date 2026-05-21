"use client";

import { motion } from "framer-motion";

import { howItWorks, type FeatureTone } from "@/lib/marketing-data";
import { cn } from "@/lib/utils";

const toneStyles: Record<FeatureTone, { wrap: string; icon: string }> = {
  blue: { wrap: "from-blue-500/25 to-blue-600/10", icon: "text-blue-400" },
  violet: { wrap: "from-violet-500/25 to-violet-600/10", icon: "text-violet-400" },
  emerald: { wrap: "from-emerald-500/25 to-emerald-600/10", icon: "text-emerald-400" },
  amber: { wrap: "from-amber-500/25 to-amber-600/10", icon: "text-amber-400" },
  pink: { wrap: "from-pink-500/25 to-pink-600/10", icon: "text-pink-400" },
  cyan: { wrap: "from-cyan-500/25 to-cyan-600/10", icon: "text-cyan-400" },
};

export function HowItWorks() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-400">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Get your screens running in minutes.
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            From sign-up to live content in four steps.
          </p>
        </motion.div>

        <div className="relative mt-16">
          {/* connecting line — desktop only */}
          <div
            aria-hidden
            className="absolute left-12 right-12 top-12 hidden h-px lg:block"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(99,102,241,0.4), rgba(139,92,246,0.4), rgba(16,185,129,0.4), rgba(245,158,11,0.4), transparent)",
            }}
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {howItWorks.map((step) => {
              const styles = toneStyles[step.tone];
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.step}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                  }}
                  className="relative flex flex-col items-center text-center"
                >
                  <div
                    className={cn(
                      "relative flex h-24 w-24 items-center justify-center rounded-2xl bg-linear-to-br backdrop-blur-sm",
                      styles.wrap
                    )}
                  >
                    <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-slate-900 text-xs font-bold text-slate-300">
                      {step.step}
                    </span>
                    <Icon className={cn("h-9 w-9", styles.icon)} strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-slate-400">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
