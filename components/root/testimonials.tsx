"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

import { testimonials } from "@/lib/marketing-data";
import { cn } from "@/lib/utils";

export function Testimonials() {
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
            What our clients say
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Loved by AV operators across India.
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {testimonials.map((t) => (
            <motion.figure
              key={t.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="relative flex h-full flex-col rounded-2xl border border-white/5 bg-slate-900/50 p-8 transition-colors hover:border-white/10"
            >
              <span
                aria-hidden
                className="absolute -top-3 left-4 select-none font-serif text-6xl leading-none text-slate-700"
              >
                &ldquo;
              </span>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <blockquote className="relative mt-5 text-base leading-relaxed text-slate-300">
                {t.quote}
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3 pt-6">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br text-sm font-semibold text-white",
                    t.avatarTone
                  )}
                >
                  {t.initials}
                </div>
                <div className="leading-tight">
                  <div className="text-sm font-medium text-white">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
