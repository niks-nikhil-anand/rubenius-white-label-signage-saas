import { TrendingDown, TrendingUp, type LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Tone = "blue" | "violet" | "emerald" | "amber" | "pink" | "indigo";

const toneStyles: Record<Tone, { wrap: string; icon: string; bar: string }> = {
  blue: {
    wrap: "bg-blue-50 dark:bg-blue-500/10",
    icon: "text-blue-600 dark:text-blue-400",
    bar: "from-blue-500 to-blue-600",
  },
  violet: {
    wrap: "bg-violet-50 dark:bg-violet-500/10",
    icon: "text-violet-600 dark:text-violet-400",
    bar: "from-violet-500 to-purple-600",
  },
  emerald: {
    wrap: "bg-emerald-50 dark:bg-emerald-500/10",
    icon: "text-emerald-600 dark:text-emerald-400",
    bar: "from-emerald-500 to-teal-600",
  },
  amber: {
    wrap: "bg-amber-50 dark:bg-amber-500/10",
    icon: "text-amber-600 dark:text-amber-400",
    bar: "from-amber-500 to-orange-500",
  },
  pink: {
    wrap: "bg-pink-50 dark:bg-pink-500/10",
    icon: "text-pink-600 dark:text-pink-400",
    bar: "from-pink-500 to-rose-500",
  },
  indigo: {
    wrap: "bg-indigo-50 dark:bg-indigo-500/10",
    icon: "text-indigo-600 dark:text-indigo-400",
    bar: "from-indigo-500 to-violet-600",
  },
};

type MetricCardProps = {
  label: string;
  value: string;
  delta?: { value: string; direction: "up" | "down"; tone?: "positive" | "negative" };
  hint?: string;
  icon: LucideIcon;
  tone?: Tone;
  progress?: { value: number; total: number; unit?: string };
};

export function MetricCard({
  label,
  value,
  delta,
  hint,
  icon: Icon,
  tone = "blue",
  progress,
}: MetricCardProps) {
  const positive =
    delta && (delta.tone ? delta.tone === "positive" : delta.direction === "up");
  const styles = toneStyles[tone];
  const pct = progress
    ? Math.min(100, Math.round((progress.value / progress.total) * 100))
    : null;

  return (
    <Card className="group relative overflow-hidden transition-all hover:shadow-card-hover hover:-translate-y-0.5">
      <CardContent className="flex flex-col gap-4 p-6">
        <div className="flex items-start justify-between">
          <span className="text-sm font-medium text-muted-foreground">{label}</span>
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-lg transition-transform group-hover:scale-110",
              styles.wrap
            )}
          >
            <Icon className={cn("h-5 w-5", styles.icon)} strokeWidth={1.75} />
          </div>
        </div>

        <div className="space-y-1">
          <div className="text-3xl font-bold tracking-tight tabular-nums text-foreground">
            {value}
          </div>
          <div className="flex items-center gap-2 text-xs">
            {delta && (
              <span
                className={cn(
                  "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 font-semibold",
                  positive
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400"
                    : "bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-400"
                )}
              >
                {delta.direction === "up" ? (
                  <TrendingUp className="h-3 w-3" strokeWidth={2.25} />
                ) : (
                  <TrendingDown className="h-3 w-3" strokeWidth={2.25} />
                )}
                {delta.value}
              </span>
            )}
            {hint && <span className="text-muted-foreground">{hint}</span>}
          </div>
        </div>

        {progress && pct !== null && (
          <div className="space-y-1.5">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className={cn(
                  "h-full rounded-full bg-linear-to-r transition-all",
                  styles.bar
                )}
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground tabular-nums">
              <span>
                {progress.value}
                {progress.unit ?? ""} of {progress.total}
                {progress.unit ?? ""}
              </span>
              <span className="font-medium text-foreground/70">{pct}%</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
