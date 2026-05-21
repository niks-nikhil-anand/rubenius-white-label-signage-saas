import { cn } from "@/lib/utils";

type Tone = "indigo" | "violet" | "blue" | "emerald" | "amber" | "pink";

const toneClass: Record<Tone, string> = {
  indigo: "bg-indigo-500/20",
  violet: "bg-violet-500/20",
  blue: "bg-blue-500/20",
  emerald: "bg-emerald-500/15",
  amber: "bg-amber-500/15",
  pink: "bg-pink-500/15",
};

export function GradientOrb({
  tone = "indigo",
  size = 384,
  className,
}: {
  tone?: Tone;
  size?: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full blur-3xl",
        toneClass[tone],
        className
      )}
      style={{ width: size, height: size }}
    />
  );
}

export function DotGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        backgroundImage:
          "radial-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
        maskImage:
          "radial-gradient(ellipse at center, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 75%)",
      }}
    />
  );
}

export function GridBeams({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(148,163,184,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.05) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
        maskImage:
          "radial-gradient(ellipse at center, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)",
      }}
    />
  );
}
