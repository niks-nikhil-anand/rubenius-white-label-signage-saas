"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Play, ShieldCheck, Sparkles } from "lucide-react";

import { DashboardMockup } from "@/components/root/dashboard-mockup";
import { DotGrid, GradientOrb } from "@/components/root/gradient-orb";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-32">
      <DotGrid />
      <GradientOrb tone="indigo" size={520} className="-left-32 -top-32" />
      <GradientOrb tone="violet" size={520} className="-right-40 top-32" />
      <GradientOrb tone="pink" size={420} className="left-1/2 top-1/3 -translate-x-1/2" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <Link
              href="/features"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/60 px-4 py-1.5 text-sm text-slate-300 backdrop-blur-sm transition-colors hover:border-indigo-500/40 hover:text-white"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400" strokeWidth={2} />
              Now with BrightSign 4K support
              <ArrowRight className="h-3.5 w-3.5 text-slate-500 transition-all group-hover:translate-x-0.5 group-hover:text-slate-300" />
            </Link>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="mt-8 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Manage{" "}
            <span className="bg-linear-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              every screen.
            </span>
            <br />
            From one dashboard.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 sm:text-xl"
          >
            The white-label digital signage CMS that lets you control content on every
            display, in every location, from a single powerful platform.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Button
              asChild
              size="lg"
              className="group h-12 rounded-full bg-linear-to-r from-indigo-600 to-violet-600 px-8 text-base font-semibold text-white shadow-[0_0_30px_rgba(99,102,241,0.35)] hover:from-indigo-500 hover:to-violet-500 hover:shadow-[0_0_50px_rgba(99,102,241,0.45)]"
            >
              <Link href="/register">
                Start free trial
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-white/10 bg-transparent px-8 text-base font-medium text-slate-300 hover:border-white/20 hover:bg-white/5 hover:text-white"
            >
              <Link href="/features">
                <Play className="h-4 w-4" />
                Watch demo
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-400" strokeWidth={1.75} />
              No credit card required
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-indigo-400" strokeWidth={1.75} />
              14-day free trial
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: "easeOut" }}
          className="relative mx-auto mt-16 max-w-5xl sm:mt-20"
          style={{ perspective: "2000px" }}
        >
          <div
            className="relative"
            style={{ transform: "rotateX(8deg)", transformStyle: "preserve-3d" }}
          >
            <GradientOrb
              tone="indigo"
              size={600}
              className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            />
            <DashboardMockup variant="overview" />
          </div>
          <div className="pointer-events-none absolute inset-x-0 -bottom-8 h-32 bg-linear-to-t from-gray-950 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
