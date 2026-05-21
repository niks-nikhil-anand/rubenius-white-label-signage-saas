"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

import { DotGrid, GradientOrb } from "@/components/root/gradient-orb";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  titleAccent,
  description,
  align = "center",
}: {
  eyebrow?: ReactNode;
  title: string;
  titleAccent?: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      <DotGrid />
      <GradientOrb tone="indigo" size={500} className="-left-40 -top-32" />
      <GradientOrb tone="violet" size={500} className="-right-40 top-32" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "max-w-3xl",
            align === "center" ? "mx-auto text-center" : ""
          )}
        >
          {eyebrow && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-900/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300 backdrop-blur-sm"
            >
              {eyebrow}
            </motion.div>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {title}{" "}
            {titleAccent && (
              <span className="bg-linear-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                {titleAccent}
              </span>
            )}
          </motion.h1>
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 text-lg leading-relaxed text-slate-400 sm:text-xl"
            >
              {description}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
