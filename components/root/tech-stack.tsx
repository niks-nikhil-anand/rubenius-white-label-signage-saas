"use client";

import { motion } from "framer-motion";

import { techStack } from "@/lib/marketing-data";

export function TechStack() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.04 } },
      }}
      className="flex flex-wrap items-center justify-center gap-2"
    >
      {techStack.map((t) => (
        <motion.span
          key={t}
          variants={{
            hidden: { opacity: 0, y: 8 },
            visible: { opacity: 1, y: 0 },
          }}
          className="rounded-full border border-white/5 bg-slate-900/60 px-3.5 py-1.5 text-xs font-medium text-slate-300"
        >
          {t}
        </motion.span>
      ))}
    </motion.div>
  );
}
