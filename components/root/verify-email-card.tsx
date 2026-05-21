"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Loader2, MailCheck, RefreshCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function VerifyEmailCard({ email }: { email?: string }) {
  const [resendIn, setResendIn] = useState(0);
  const [resending, setResending] = useState(false);
  const [resentAt, setResentAt] = useState<string | null>(null);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setInterval(() => setResendIn((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [resendIn]);

  async function onResend() {
    setResending(true);
    await new Promise((r) => setTimeout(r, 700));
    setResending(false);
    setResendIn(30);
    setResentAt(new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }));
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-violet-500/20 bg-linear-to-br from-violet-500/10 via-slate-900/40 to-slate-900/40 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-violet-500/15">
          <MailCheck className="h-7 w-7 text-violet-300" strokeWidth={1.75} />
        </div>
        <h3 className="mt-5 text-xl font-semibold text-white">Check your inbox</h3>
        <p className="mt-2 text-sm text-slate-400">
          We sent a verification link to{" "}
          <span className="font-medium text-slate-200">
            {email ?? "your email"}
          </span>
          . Click the link to activate your workspace.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Button
            type="button"
            onClick={onResend}
            disabled={resendIn > 0 || resending}
            variant="outline"
            className="h-10 justify-center gap-2 rounded-lg border-white/10 bg-slate-900/40 text-slate-200 hover:border-white/20 hover:bg-slate-800/50 hover:text-white disabled:opacity-60"
          >
            {resending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending…
              </>
            ) : resendIn > 0 ? (
              <>
                <RefreshCcw className="h-4 w-4" strokeWidth={1.75} />
                Resend in {resendIn}s
              </>
            ) : (
              <>
                <RefreshCcw className="h-4 w-4" strokeWidth={1.75} />
                Resend email
              </>
            )}
          </Button>
          <Button
            asChild
            className={cn(
              "group h-10 rounded-lg bg-linear-to-r from-indigo-600 to-violet-600 text-white hover:from-indigo-500 hover:to-violet-500"
            )}
          >
            <Link href="/dashboard">
              I&apos;ve verified
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </div>

        {resentAt && (
          <p className="mt-4 text-xs text-emerald-400">
            Email re-sent at {resentAt}.
          </p>
        )}
      </div>

      <div className="space-y-2 text-center text-xs text-slate-500">
        <p>
          Wrong email?{" "}
          <Link href="/register" className="text-indigo-400 hover:text-indigo-300">
            Use a different one
          </Link>
          .
        </p>
        <p>
          Need help?{" "}
          <Link href="/contact" className="text-indigo-400 hover:text-indigo-300">
            Contact support
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
