"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { pricingTiers } from "@/lib/marketing-data";
import { cn } from "@/lib/utils";

type Cycle = "monthly" | "annual";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function PricingCards({
  withHeader = true,
}: {
  withHeader?: boolean;
}) {
  const [cycle, setCycle] = useState<Cycle>("monthly");

  const formatted = useMemo(
    () =>
      pricingTiers.map((t) => {
        const monthly = inr.format(t.monthlyInr);
        const annualMonthlyEquivalent = inr.format(Math.round(t.annualInr / 12));
        return {
          ...t,
          display: cycle === "monthly" ? monthly : annualMonthlyEquivalent,
          // crossed-out price when annual: show the un-discounted monthly
          original: cycle === "annual" ? monthly : null,
          billed:
            cycle === "annual"
              ? `Billed annually · ${inr.format(t.annualInr)} / year`
              : "Billed monthly",
        };
      }),
    [cycle]
  );

  return (
    <section className="relative isolate py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {withHeader && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-400">
              Pricing
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Simple, transparent pricing in <span className="bg-linear-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">₹ INR</span>.
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              Start free. Upgrade when you're ready. Cancel anytime.
            </p>
          </motion.div>
        )}

        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-slate-900/60 p-1 backdrop-blur-sm">
            {(["monthly", "annual"] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCycle(c)}
                aria-pressed={cycle === c}
                className={cn(
                  "relative rounded-full px-5 py-1.5 text-sm font-medium transition-colors",
                  cycle === c
                    ? "bg-linear-to-r from-indigo-600 to-violet-600 text-white shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                    : "text-slate-400 hover:text-white"
                )}
              >
                <span className="capitalize">{c}</span>
                {c === "annual" && (
                  <span
                    className={cn(
                      "ml-2 inline-flex items-center rounded-full px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                      cycle === "annual"
                        ? "bg-white/15 text-emerald-200"
                        : "bg-emerald-500/15 text-emerald-400"
                    )}
                  >
                    Save 16%
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
          }}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3 lg:items-start"
        >
          {formatted.map((tier) => {
            const popular = tier.popular;
            const enterprise = tier.enterprise;
            return (
              <motion.div
                key={tier.id}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
                className={cn(
                  "relative flex flex-col rounded-2xl border bg-slate-900/50 p-8",
                  popular
                    ? "border-indigo-500/50 bg-slate-900/80 shadow-[0_0_60px_rgba(99,102,241,0.18)] lg:scale-[1.04]"
                    : enterprise
                      ? "border-amber-500/30 bg-slate-900/50"
                      : "border-white/5"
                )}
              >
                {popular && (
                  <div className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-linear-to-r from-indigo-600 to-violet-600 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(99,102,241,0.5)]">
                    <Sparkles className="h-3 w-3" strokeWidth={2.25} />
                    Most popular
                  </div>
                )}
                {enterprise && (
                  <div className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-linear-to-r from-amber-500 to-orange-500 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(245,158,11,0.4)]">
                    For scale
                  </div>
                )}

                <div className="flex flex-col gap-1">
                  <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                  <p className="text-sm text-slate-400">{tier.blurb}</p>
                </div>

                <div className="mt-6 flex items-baseline gap-2">
                  {tier.original && (
                    <span className="text-lg font-medium text-slate-600 line-through">
                      {tier.original}
                    </span>
                  )}
                  <span className="text-4xl font-bold tracking-tight text-white tabular-nums">
                    {tier.display}
                  </span>
                  <span className="text-base font-medium text-slate-500">/ mo</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">{tier.billed}</p>

                <div className="mt-5 inline-flex items-center gap-2 rounded-md border border-white/5 bg-slate-800/50 px-3 py-2 text-sm font-medium text-slate-200">
                  {tier.screens}
                </div>

                <ul className="mt-6 space-y-2.5">
                  {tier.features.map((f) => (
                    <li key={f.label} className="flex items-start gap-2.5">
                      {f.included ? (
                        <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15">
                          <Check className="h-2.5 w-2.5 text-emerald-400" strokeWidth={3} />
                        </span>
                      ) : (
                        <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-800/80">
                          <X className="h-2.5 w-2.5 text-slate-600" strokeWidth={2.5} />
                        </span>
                      )}
                      <span
                        className={cn(
                          "text-sm",
                          f.included ? "text-slate-300" : "text-slate-600 line-through"
                        )}
                      >
                        {f.label}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  className={cn(
                    "group mt-8 h-11 w-full rounded-full text-sm font-semibold",
                    popular
                      ? "bg-linear-to-r from-indigo-600 to-violet-600 text-white shadow-[0_0_30px_rgba(99,102,241,0.35)] hover:from-indigo-500 hover:to-violet-500"
                      : enterprise
                        ? "bg-linear-to-r from-amber-500 to-orange-500 text-white hover:from-amber-400 hover:to-orange-400"
                        : "border border-white/10 bg-transparent text-white hover:bg-white/5"
                  )}
                >
                  <Link href={tier.ctaHref}>
                    {tier.ctaLabel}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
              </motion.div>
            );
          })}
        </motion.div>

        <p className="mt-8 text-center text-xs text-slate-500">
          All plans include a 14-day free trial · GST included · Cancel anytime
        </p>
      </div>
    </section>
  );
}
