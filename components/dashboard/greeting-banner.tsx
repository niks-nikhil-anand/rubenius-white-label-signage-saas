"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

function timeBasedGreeting(date: Date) {
  const hour = date.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

const longDate = new Intl.DateTimeFormat("en-IN", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
});

export function GreetingBanner({
  name,
  message = "Here's what's happening with your screens today.",
}: {
  name: string;
  message?: string;
}) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
  }, []);

  const greeting = now ? timeBasedGreeting(now) : "Welcome back";
  const date = now ? longDate.format(now) : "";

  return (
    <div className="relative overflow-hidden rounded-2xl border border-violet-100 bg-linear-to-r from-blue-50 via-violet-50 to-purple-50 p-6 dark:border-violet-500/20 dark:from-blue-950/30 dark:via-violet-950/30 dark:to-purple-950/30">
      <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-linear-to-br from-violet-300/40 to-purple-400/30 blur-3xl dark:from-violet-500/20 dark:to-purple-500/10" />
      <div className="absolute -bottom-12 right-32 h-32 w-32 rounded-full bg-linear-to-br from-pink-300/30 to-rose-400/20 blur-3xl dark:from-pink-500/15 dark:to-rose-500/10" />

      <div className="relative flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-white/70 px-2.5 py-0.5 text-xs font-medium text-violet-700 backdrop-blur-sm dark:border-violet-500/30 dark:bg-white/5 dark:text-violet-300">
            <Sparkles className="h-3 w-3" strokeWidth={2} />
            Workspace overview
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {greeting}, <span className="bg-linear-to-r from-indigo-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">{name}</span>
          </h1>
          <p className="text-sm text-muted-foreground">{message}</p>
        </div>
        {date && (
          <div className="rounded-lg border bg-card/60 px-3 py-2 text-sm font-medium text-foreground backdrop-blur-sm">
            {date}
          </div>
        )}
      </div>
    </div>
  );
}
