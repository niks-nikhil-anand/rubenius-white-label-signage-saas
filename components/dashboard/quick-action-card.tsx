import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type Tone = "blue" | "violet" | "emerald" | "amber" | "pink";

const toneStyles: Record<Tone, { ring: string; icon: string; iconBg: string }> = {
  blue: {
    ring: "hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-500/5",
    icon: "text-blue-600 dark:text-blue-400",
    iconBg: "bg-blue-100 dark:bg-blue-500/15",
  },
  violet: {
    ring: "hover:border-violet-400 hover:bg-violet-50/50 dark:hover:bg-violet-500/5",
    icon: "text-violet-600 dark:text-violet-400",
    iconBg: "bg-violet-100 dark:bg-violet-500/15",
  },
  emerald: {
    ring: "hover:border-emerald-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-500/5",
    icon: "text-emerald-600 dark:text-emerald-400",
    iconBg: "bg-emerald-100 dark:bg-emerald-500/15",
  },
  amber: {
    ring: "hover:border-amber-400 hover:bg-amber-50/50 dark:hover:bg-amber-500/5",
    icon: "text-amber-600 dark:text-amber-400",
    iconBg: "bg-amber-100 dark:bg-amber-500/15",
  },
  pink: {
    ring: "hover:border-pink-400 hover:bg-pink-50/50 dark:hover:bg-pink-500/5",
    icon: "text-pink-600 dark:text-pink-400",
    iconBg: "bg-pink-100 dark:bg-pink-500/15",
  },
};

export function QuickActionCard({
  href,
  icon: Icon,
  title,
  description,
  tone = "blue",
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  tone?: Tone;
}) {
  const styles = toneStyles[tone];
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex items-start gap-4 rounded-xl border-2 border-dashed border-border bg-card/30 p-5 transition-all",
        styles.ring
      )}
    >
      <div
        className={cn(
          "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105",
          styles.iconBg
        )}
      >
        <Icon className={cn("h-6 w-6", styles.icon)} strokeWidth={1.75} />
      </div>
      <div className="min-w-0 flex-1 space-y-0.5">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <ArrowRight
        className="h-4 w-4 shrink-0 self-center text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100"
        strokeWidth={1.75}
      />
    </Link>
  );
}
