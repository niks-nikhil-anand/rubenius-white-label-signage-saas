import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

import { DotGrid, GradientOrb } from "@/components/root/gradient-orb";

export function AuthShell({
  side,
  switchPrompt,
  switchLabel,
  switchHref,
  children,
}: {
  side?: ReactNode;
  switchPrompt: string;
  switchLabel: string;
  switchHref: string;
  children: ReactNode;
}) {
  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-hidden">
      <DotGrid />
      <GradientOrb tone="indigo" size={500} className="-left-32 -top-32" />
      <GradientOrb tone="violet" size={500} className="-right-32 bottom-0" />

      {/* Top bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" strokeWidth={1.75} />
          <span className="text-sm">Back to site</span>
        </Link>
        <Link href="/" className="inline-flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-indigo-500 via-violet-500 to-purple-600 text-white font-bold shadow-[0_0_20px_rgba(139,92,246,0.35)]">
            R
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            Rubenius
          </span>
        </Link>
        <div className="hidden text-sm text-slate-400 sm:block">
          {switchPrompt}{" "}
          <Link
            href={switchHref}
            className="font-medium text-indigo-400 transition-colors hover:text-indigo-300"
          >
            {switchLabel}
          </Link>
        </div>
        <Link
          href={switchHref}
          className="text-sm font-medium text-indigo-400 transition-colors hover:text-indigo-300 sm:hidden"
        >
          {switchLabel}
        </Link>
      </header>

      {/* Body */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-12 px-4 pb-16 pt-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:px-8">
        {side && (
          <aside className="hidden flex-col justify-between lg:flex">
            {side}
          </aside>
        )}
        <main className="flex w-full max-w-md flex-col justify-center self-center">
          {children}
        </main>
      </div>
    </div>
  );
}
