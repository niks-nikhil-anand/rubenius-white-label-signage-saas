import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const tones = {
  success: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-transparent",
  warning: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-transparent",
  danger: "bg-red-500/10 text-red-600 dark:text-red-400 border-transparent",
  info: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-transparent",
  neutral: "bg-muted text-muted-foreground border-transparent",
} as const;

type Tone = keyof typeof tones;

export function StatusBadge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Badge variant="outline" className={cn(tones[tone], className)}>
      {children}
    </Badge>
  );
}
