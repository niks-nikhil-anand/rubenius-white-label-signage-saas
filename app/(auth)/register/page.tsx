import { Check, Clock, ShieldCheck } from "lucide-react";

import { AuthShell } from "@/components/root/auth-shell";
import { RegisterForm } from "@/components/root/register-form";

export const metadata = {
  title: "Start free trial — Rubenius",
  description: "Create your Rubenius workspace and start managing screens in minutes.",
};

const perks = [
  "Unlimited content uploads during trial",
  "Pair up to 25 screens",
  "All Pro features unlocked",
  "Real-time BrightSign integration",
  "Email + chat support",
];

export default function RegisterPage() {
  return (
    <AuthShell
      switchPrompt="Already have an account?"
      switchLabel="Sign in"
      switchHref="/login"
      side={
        <>
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-violet-300">
              14-day free trial
            </div>
            <h1 className="mt-8 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl">
              Your screens, on{" "}
              <span className="bg-linear-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                a platform built for India.
              </span>
            </h1>
            <p className="mt-5 max-w-md text-base text-slate-400">
              Spin up a workspace, upload your first asset, and push to a screen — all
              in under three minutes.
            </p>
          </div>

          <ul className="space-y-3">
            {perks.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-slate-300">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15">
                  <Check className="h-3 w-3 text-emerald-400" strokeWidth={2.5} />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" strokeWidth={1.75} />
              GST-compliant invoicing
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-indigo-400" strokeWidth={1.75} />
              No credit card required
            </span>
          </div>
        </>
      }
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Create your workspace
        </h2>
        <p className="mt-1.5 text-sm text-slate-400">
          Get started — it&apos;s free for 14 days.
        </p>
      </div>
      <RegisterForm />
    </AuthShell>
  );
}
