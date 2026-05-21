"use client";

import { motion } from "framer-motion";
import { Check, Cpu } from "lucide-react";

import { GradientOrb } from "@/components/root/gradient-orb";

const bullets = [
  "4K and HD player support — XT5, XD5, HD5",
  "Remote reboot, refresh, and screenshot capture",
  "Real-time status via OAuth2 + bsn.Control API",
  "Proof-of-play analytics streamed back to your dashboard",
  "Offline content caching with auto-resume",
];

export function BrightSignHighlight() {
  return (
    <section className="relative isolate py-24 sm:py-32">
      <GradientOrb tone="indigo" size={420} className="-left-32 top-10" />
      <GradientOrb tone="violet" size={420} className="-right-32 bottom-10" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative overflow-hidden rounded-3xl border border-white/5 bg-linear-to-br from-slate-800/80 to-slate-900/80 p-10 shadow-[0_0_80px_rgba(99,102,241,0.08)] sm:p-14"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(99,102,241,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,102,241,0.06) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              maskImage:
                "radial-gradient(ellipse at top right, rgba(0,0,0,0.6), rgba(0,0,0,0))",
            }}
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                <Cpu className="h-3.5 w-3.5" strokeWidth={2} />
                Powered by BrightSign
              </div>
              <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Enterprise-grade hardware.
                <br />
                <span className="bg-linear-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                  Seamless cloud integration.
                </span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-400">
                Rubenius connects directly to BrightSign media players via their
                bsn.Control API with OAuth2 authentication. Your content flows from
                cloud to screen in seconds — no extra appliances, no middleware.
              </p>
            </div>

            <ul className="space-y-3.5">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15">
                    <Check className="h-3 w-3 text-emerald-400" strokeWidth={2.5} />
                  </span>
                  <span className="text-sm text-slate-300">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
