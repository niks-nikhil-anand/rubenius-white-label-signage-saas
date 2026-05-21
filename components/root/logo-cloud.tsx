"use client";

import { motion } from "framer-motion";

import { partnerLogos } from "@/lib/marketing-data";

export function LogoCloud() {
  return (
    <section className="border-y border-white/5 bg-slate-900/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-500"
        >
          Trusted by leading AV integrators and retail brands across India
        </motion.p>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
          }}
          className="mt-8 grid grid-cols-3 gap-x-6 gap-y-6 sm:grid-cols-6"
        >
          {partnerLogos.map((name) => (
            <motion.div
              key={name}
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
              className="flex h-10 items-center justify-center rounded-lg border border-white/5 bg-slate-900/60 px-4 text-xs font-bold uppercase tracking-wider text-slate-500 opacity-70 transition-opacity hover:opacity-100"
            >
              {name}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
