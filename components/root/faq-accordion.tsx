"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";

import { faqs } from "@/lib/marketing-data";
import { cn } from "@/lib/utils";

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl">
      <ul className="space-y-3">
        {faqs.map((item, idx) => {
          const isOpen = open === idx;
          return (
            <motion.li
              key={item.q}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className={cn(
                "overflow-hidden rounded-xl border bg-slate-900/40 transition-colors",
                isOpen
                  ? "border-indigo-500/30 bg-slate-900/70"
                  : "border-white/5 hover:border-white/10"
              )}
            >
              <button
                onClick={() => setOpen(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-white transition-colors hover:text-indigo-300"
              >
                <span>{item.q}</span>
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors",
                    isOpen
                      ? "bg-indigo-500/20 text-indigo-300"
                      : "bg-slate-800/70 text-slate-400"
                  )}
                >
                  {isOpen ? (
                    <Minus className="h-3.5 w-3.5" strokeWidth={2.25} />
                  ) : (
                    <Plus className="h-3.5 w-3.5" strokeWidth={2.25} />
                  )}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 text-sm leading-relaxed text-slate-400">
                      {item.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
