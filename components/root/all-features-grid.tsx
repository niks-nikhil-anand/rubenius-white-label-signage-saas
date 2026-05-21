"use client";

import { motion } from "framer-motion";

import { allFeatures, type FeatureTone } from "@/lib/marketing-data";
import { cn } from "@/lib/utils";

const toneStyles: Record<FeatureTone, { wrap: string; icon: string }> = {
  blue: { wrap: "bg-blue-500/10", icon: "text-blue-400" },
  violet: { wrap: "bg-violet-500/10", icon: "text-violet-400" },
  emerald: { wrap: "bg-emerald-500/10", icon: "text-emerald-400" },
  amber: { wrap: "bg-amber-500/10", icon: "text-amber-400" },
  pink: { wrap: "bg-pink-500/10", icon: "text-pink-400" },
  cyan: { wrap: "bg-cyan-500/10", icon: "text-cyan-400" },
};

export function AllFeaturesGrid() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.04 } },
          }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {allFeatures.map((f) => {
            const styles = toneStyles[f.tone];
            const Icon = f.icon;
            return (
              <motion.div
                key={f.id}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
                className="group flex flex-col gap-3 rounded-xl border border-white/5 bg-slate-900/40 p-5 transition-all hover:border-white/10 hover:bg-slate-800/40"
              >
                <div
                  className={cn(
                    "inline-flex h-9 w-9 items-center justify-center rounded-lg",
                    styles.wrap
                  )}
                >
                  <Icon className={cn("h-4 w-4", styles.icon)} strokeWidth={1.75} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-white">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{f.blurb}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
