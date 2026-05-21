"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";

import { GoogleIcon } from "@/components/root/google-icon";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", remember: true });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    router.push("/dashboard");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <Button
        type="button"
        variant="outline"
        className="h-11 w-full justify-center gap-3 rounded-lg border-white/10 bg-slate-900/50 text-slate-100 hover:border-white/20 hover:bg-slate-800/60 hover:text-white"
      >
        <GoogleIcon className="h-4 w-4" />
        Continue with Google
      </Button>

      <div className="relative flex items-center">
        <span className="h-px flex-1 bg-white/10" />
        <span className="px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          or with email
        </span>
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm text-slate-300">
          Work email
        </Label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" strokeWidth={1.75} />
          <Input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="you@company.com"
            className="h-11 border-white/10 bg-slate-950/50 pl-10 text-white placeholder:text-slate-600 focus-visible:border-indigo-500 focus-visible:ring-1 focus-visible:ring-indigo-500"
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="password" className="text-sm text-slate-300">
            Password
          </Label>
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-indigo-400 transition-colors hover:text-indigo-300"
          >
            Forgot password?
          </Link>
        </div>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" strokeWidth={1.75} />
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            placeholder="••••••••"
            className="h-11 border-white/10 bg-slate-950/50 pl-10 pr-10 text-white placeholder:text-slate-600 focus-visible:border-indigo-500 focus-visible:ring-1 focus-visible:ring-indigo-500"
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-500 transition-colors hover:bg-white/5 hover:text-slate-300"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Eye className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Checkbox
          id="remember"
          checked={form.remember}
          onCheckedChange={(v) => setForm((f) => ({ ...f, remember: v === true }))}
          className="border-white/15 bg-slate-900/40 data-[state=checked]:border-indigo-500 data-[state=checked]:bg-indigo-500"
        />
        <Label htmlFor="remember" className="text-sm font-normal text-slate-400">
          Keep me signed in for 30 days
        </Label>
      </div>

      <Button
        type="submit"
        disabled={submitting}
        className={cn(
          "group h-11 w-full rounded-lg bg-linear-to-r from-indigo-600 to-violet-600 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.3)] transition-all hover:from-indigo-500 hover:to-violet-500 hover:shadow-[0_0_36px_rgba(99,102,241,0.4)]",
          submitting && "opacity-80"
        )}
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Signing in…
          </>
        ) : (
          <>
            Sign in
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </Button>
    </form>
  );
}
