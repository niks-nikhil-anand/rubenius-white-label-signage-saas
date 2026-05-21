"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Globe, ShieldCheck, Zap } from "lucide-react";

import { GradientOrb } from "@/components/root/gradient-orb";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="relative isolate py-24 sm:py-32">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <GradientOrb tone="indigo" size={500} className="-left-32 top-10" />
        <GradientOrb tone="violet" size={500} className="-right-32 bottom-10" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative overflow-hidden rounded-3xl border border-indigo-500/20 bg-linear-to-br from-indigo-600/20 via-violet-600/10 to-purple-600/20 px-6 py-16 text-center shadow-[0_0_120px_rgba(99,102,241,0.18)] sm:px-12 sm:py-20"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              maskImage:
                "radial-gradient(ellipse at center, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 75%)",
            }}
          />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to transform your{" "}
              <span className="bg-linear-to-r from-indigo-300 via-violet-300 to-purple-300 bg-clip-text text-transparent">
                digital signage?
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-400">
              Start your 14-day free trial today. No credit card required.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="group h-12 rounded-full bg-linear-to-r from-indigo-600 to-violet-600 px-8 text-base font-semibold text-white shadow-[0_0_30px_rgba(99,102,241,0.45)] hover:from-indigo-500 hover:to-violet-500 hover:shadow-[0_0_50px_rgba(99,102,241,0.55)]"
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
                className="h-12 rounded-full border-white/15 bg-transparent px-8 text-base font-medium text-slate-200 hover:border-white/25 hover:bg-white/5 hover:text-white"
              >
                <Link href="/contact">Book a demo</Link>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" strokeWidth={1.75} />
                SOC 2 ready
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-4 w-4 text-blue-400" strokeWidth={1.75} />
                AWS Mumbai
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-amber-400" strokeWidth={1.75} />
                99.9% uptime
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
