import { Star } from "lucide-react";

import { AuthShell } from "@/components/root/auth-shell";
import { LoginForm } from "@/components/root/login-form";

export const metadata = {
  title: "Log in — Rubenius",
  description: "Sign in to your Rubenius workspace.",
};

export default function LoginPage() {
  return (
    <AuthShell
      switchPrompt="Don't have an account?"
      switchLabel="Start free trial"
      switchHref="/register"
      side={
        <>
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              All systems operational
            </div>
            <h1 className="mt-8 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl">
              Welcome back to{" "}
              <span className="bg-linear-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                Rubenius.
              </span>
            </h1>
            <p className="mt-5 max-w-md text-base text-slate-400">
              Manage every screen, every playlist, every location — from one
              dashboard.
            </p>
          </div>

          <figure className="relative max-w-md rounded-2xl border border-white/5 bg-slate-900/50 p-6 backdrop-blur-sm">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-amber-400 text-amber-400"
                  strokeWidth={1.5}
                />
              ))}
            </div>
            <blockquote className="mt-3 text-sm leading-relaxed text-slate-300">
              &ldquo;Rubenius replaced three tools for us. One dashboard for 120
              screens across 12 locations — and our team picked it up in an
              afternoon.&rdquo;
            </blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-indigo-500 to-violet-600 text-xs font-semibold text-white">
                RM
              </div>
              <div className="leading-tight">
                <div className="text-sm font-medium text-white">Rajesh Menon</div>
                <div className="text-xs text-slate-500">CTO, RetailMax</div>
              </div>
            </figcaption>
          </figure>
        </>
      }
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Sign in to your workspace
        </h2>
        <p className="mt-1.5 text-sm text-slate-400">
          Enter your credentials to continue.
        </p>
      </div>
      <LoginForm />
    </AuthShell>
  );
}
