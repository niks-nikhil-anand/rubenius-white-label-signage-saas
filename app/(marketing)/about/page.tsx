import { Flag, Sparkles, Target, Zap } from "lucide-react";

import { CtaSection } from "@/components/root/cta-section";
import { PageHero } from "@/components/root/page-hero";
import { TechStack } from "@/components/root/tech-stack";
import { aboutStats, teamMembers } from "@/lib/marketing-data";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "About — Rubenius",
  description:
    "Built in India for India's signage industry. The story behind Rubenius and Aivorn Technology.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={
          <>
            <Flag className="h-3 w-3" strokeWidth={2.25} />
            Our story
          </>
        }
        title="Built in India, for India's"
        titleAccent="signage industry."
        description="Global signage tools aren't built for the realities of Indian retail, hospitality, or hospitals. So we built one that is — premium, modern, and priced in rupees."
      />

      {/* Story */}
      <section className="relative py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-3 lg:gap-12 lg:px-8">
          <div className="space-y-3 lg:col-span-1">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
              <Target className="h-5 w-5 text-violet-400" strokeWidth={1.75} />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white">Why we built it.</h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-slate-400 lg:col-span-2">
            <p>
              Rubenius started as a custom CMS for a single client — Ashok Das, who needed
              to manage signage across a growing retail footprint. The international tools
              were either too expensive, too generic, or too tied to specific hardware.
            </p>
            <p>
              Halfway through the build, we realised the same gap exists for hundreds of
              AV integrators across India. So we re-architected as a multi-tenant SaaS — one
              platform that any operator can spin up, brand as their own, and resell.
            </p>
            <p>
              Today Rubenius runs production signage in malls, hospitals, schools, restaurants,
              and corporate offices — all from a single codebase, with each tenant fully
              isolated and free to design their own experience.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/5 bg-slate-900/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 py-16 sm:grid-cols-4 sm:px-6 lg:px-8">
          {aboutStats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center text-center sm:border-r sm:border-white/5 sm:last:border-r-0"
            >
              <div className="bg-linear-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-2 text-xs uppercase tracking-wider text-slate-500">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-400">
              Team
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built by Aivorn Technology.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-400">
              A two-person studio in Bhubaneswar that pairs senior engineers with
              AI-assisted workflows to ship at startup speed.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {teamMembers.map((m) => (
              <div
                key={m.name}
                className="flex items-center gap-4 rounded-2xl border border-white/5 bg-slate-900/40 p-5"
              >
                <div
                  className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-linear-to-br text-sm font-semibold text-white",
                    m.avatarTone
                  )}
                >
                  {m.initials}
                </div>
                <div className="leading-tight">
                  <div className="text-base font-semibold text-white">{m.name}</div>
                  <div className="text-sm text-slate-400">{m.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-900/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-300">
              <Zap className="h-3 w-3 text-amber-400" strokeWidth={2.25} />
              Modern stack
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Built on the platforms we&apos;d bet on tomorrow.
            </h2>
          </div>
          <TechStack />
        </div>
      </section>

      {/* Closing note */}
      <section className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <Sparkles className="mx-auto h-6 w-6 text-amber-400" strokeWidth={1.75} />
          <blockquote className="mt-5 text-xl leading-relaxed text-slate-300 sm:text-2xl">
            &ldquo;We didn&apos;t want to build another generic SaaS. We wanted Rubenius
            to feel like the tool you&apos;d build for yourself — if you had three months
            and access to AI.&rdquo;
          </blockquote>
          <div className="mt-5 text-sm text-slate-500">— The Aivorn team</div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
