"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Building2 } from "lucide-react";

import { Button } from "@/components/ui/button";

export function EnterpriseCta() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-4xl rounded-2xl border border-amber-500/20 bg-linear-to-br from-amber-950/40 via-slate-900/60 to-slate-900/60 p-8 sm:p-10"
    >
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-amber-500/25 to-orange-500/15">
            <Building2 className="h-6 w-6 text-amber-400" strokeWidth={1.75} />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Need more? Let&apos;s talk.</h3>
            <p className="mt-1 text-sm text-slate-400">
              Custom pricing for 100+ screens, dedicated CSM, SLA guarantees, and on-call hardware support.
            </p>
          </div>
        </div>
        <Button
          asChild
          className="group shrink-0 rounded-full bg-linear-to-r from-amber-500 to-orange-500 px-5 text-white hover:from-amber-400 hover:to-orange-400"
        >
          <Link href="/contact">
            Contact sales
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Button>
      </div>
    </motion.div>
  );
}
