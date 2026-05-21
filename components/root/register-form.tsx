"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
} from "lucide-react";

import { GoogleIcon } from "@/components/root/google-icon";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

function scorePassword(p: string) {
  let score = 0;
  if (p.length >= 8) score++;
  if (/[A-Z]/.test(p)) score++;
  if (/[0-9]/.test(p)) score++;
  if (/[^A-Za-z0-9]/.test(p)) score++;
  if (p.length >= 12) score++;
  return Math.min(score, 4);
}

const strengthLabels = ["Too weak", "Weak", "Fair", "Strong", "Excellent"];
const strengthColors = [
  "bg-red-500",
  "bg-amber-500",
  "bg-amber-500",
  "bg-emerald-500",
  "bg-emerald-500",
];

export function RegisterForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    password: "",
    accept: false,
  });

  const strength = useMemo(() => scorePassword(form.password), [form.password]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.accept) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    router.push(`/verify-email?email=${encodeURIComponent(form.email)}`);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <Button
        type="button"
        variant="outline"
        className="h-11 w-full justify-center gap-3 rounded-lg border-white/10 bg-slate-900/50 text-slate-100 hover:border-white/20 hover:bg-slate-800/60 hover:text-white"
      >
        <GoogleIcon className="h-4 w-4" />
        Sign up with Google
      </Button>

      <div className="relative flex items-center">
        <span className="h-px flex-1 bg-white/10" />
        <span className="px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          or with email
        </span>
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm text-slate-300">
            Full name
          </Label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" strokeWidth={1.75} />
            <Input
              id="name"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Ananya Kapoor"
              className="h-11 border-white/10 bg-slate-950/50 pl-10 text-white placeholder:text-slate-600 focus-visible:border-indigo-500 focus-visible:ring-1 focus-visible:ring-indigo-500"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="company" className="text-sm text-slate-300">
            Company
          </Label>
          <div className="relative">
            <Building2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" strokeWidth={1.75} />
            <Input
              id="company"
              required
              autoComplete="organization"
              value={form.company}
              onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
              placeholder="RetailMax India"
              className="h-11 border-white/10 bg-slate-950/50 pl-10 text-white placeholder:text-slate-600 focus-visible:border-indigo-500 focus-visible:ring-1 focus-visible:ring-indigo-500"
            />
          </div>
        </div>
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
        <Label htmlFor="password" className="text-sm text-slate-300">
          Password
        </Label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" strokeWidth={1.75} />
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            required
            minLength={8}
            autoComplete="new-password"
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            placeholder="At least 8 characters"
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
        {form.password.length > 0 && (
          <div className="mt-2 space-y-1.5">
            <div className="flex h-1 gap-1">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors",
                    i < strength ? strengthColors[strength] : "bg-white/10"
                  )}
                />
              ))}
            </div>
            <div className="text-xs text-slate-500">
              {strengthLabels[strength]} — 8+ chars with mixed case, numbers, symbols.
            </div>
          </div>
        )}
      </div>

      <div className="flex items-start gap-2.5">
        <Checkbox
          id="accept"
          checked={form.accept}
          onCheckedChange={(v) => setForm((f) => ({ ...f, accept: v === true }))}
          className="mt-0.5 border-white/15 bg-slate-900/40 data-[state=checked]:border-indigo-500 data-[state=checked]:bg-indigo-500"
        />
        <Label htmlFor="accept" className="text-xs font-normal leading-relaxed text-slate-400">
          I agree to the{" "}
          <Link href="/" className="text-indigo-400 hover:text-indigo-300">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/" className="text-indigo-400 hover:text-indigo-300">
            Privacy Policy
          </Link>
          .
        </Label>
      </div>

      <Button
        type="submit"
        disabled={submitting || !form.accept}
        className={cn(
          "group h-11 w-full rounded-lg bg-linear-to-r from-indigo-600 to-violet-600 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.3)] transition-all hover:from-indigo-500 hover:to-violet-500 hover:shadow-[0_0_36px_rgba(99,102,241,0.4)] disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none disabled:hover:from-indigo-600 disabled:hover:to-violet-600"
        )}
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Creating your workspace…
          </>
        ) : (
          <>
            Start free trial
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </Button>

      <p className="text-center text-xs text-slate-500">
        No credit card · 14 days free · cancel anytime
      </p>
    </form>
  );
}
