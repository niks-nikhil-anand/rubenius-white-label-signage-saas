"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

import { stats } from "@/lib/marketing-data";

function formatValue(value: number, suffix?: string, decimals = 0) {
  if (decimals > 0) {
    return `${value.toFixed(decimals)}${suffix ?? ""}`;
  }
  if (value >= 1000) {
    return `${Math.round(value).toLocaleString("en-IN")}${suffix ?? ""}`;
  }
  return `${Math.round(value)}${suffix ?? ""}`;
}

function Counter({
  target,
  suffix,
  decimals = 0,
  duration = 1600,
  start,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
  start: boolean;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let rafId: number;
    const startTime = performance.now();
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(target * eased);
      if (t < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [start, target, duration]);

  return <>{formatValue(value, suffix, decimals)}</>;
}

export function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="border-y border-white/5 bg-slate-900/40">
      <div
        ref={ref}
        className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-4 py-16 sm:grid-cols-4 sm:px-6 lg:px-8"
      >
        {stats.map((s, idx) => {
          const decimals = s.raw % 1 !== 0 ? 1 : 0;
          // special case 24/7 — display literal text instead of counting
          const isFixed = s.label === "Customer support";
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="relative flex flex-col items-center text-center sm:border-r sm:border-white/5 sm:last:border-r-0"
            >
              <div className="bg-linear-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent tabular-nums sm:text-5xl">
                {isFixed ? s.value : <Counter target={s.raw} suffix={s.suffix} decimals={decimals} start={inView} />}
              </div>
              <div className="mt-2 text-sm text-slate-500">{s.label}</div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
