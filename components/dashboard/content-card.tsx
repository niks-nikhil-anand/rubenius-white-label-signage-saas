import { Eye, FileText, Globe, Image as ImageIcon, MoreVertical, Play } from "lucide-react";

import { TagPill } from "@/components/dashboard/tag-pill";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  formatDuration,
  formatSize,
  type MediaItem,
  type MediaType,
} from "@/lib/mock-content";

const typeBadge: Record<MediaType, { label: string; cls: string }> = {
  image: { label: "IMG", cls: "bg-violet-500 text-white" },
  video: { label: "VIDEO", cls: "bg-pink-500 text-white" },
  html: { label: "HTML", cls: "bg-amber-500 text-white" },
  url: { label: "WEB", cls: "bg-blue-500 text-white" },
};

const imageGradients = [
  "from-blue-100 to-violet-100 dark:from-blue-500/20 dark:to-violet-500/20",
  "from-pink-100 to-rose-100 dark:from-pink-500/20 dark:to-rose-500/20",
  "from-emerald-100 to-teal-100 dark:from-emerald-500/20 dark:to-teal-500/20",
  "from-amber-100 to-orange-100 dark:from-amber-500/20 dark:to-orange-500/20",
  "from-indigo-100 to-blue-100 dark:from-indigo-500/20 dark:to-blue-500/20",
  "from-fuchsia-100 to-purple-100 dark:from-fuchsia-500/20 dark:to-purple-500/20",
];

function gradientFor(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return imageGradients[h % imageGradients.length];
}

export function ContentCard({ item }: { item: MediaItem }) {
  const badge = typeBadge[item.type];
  const isVideo = item.type === "video";

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border bg-card shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover">
      {/* Thumbnail area */}
      <div
        className={cn(
          "relative aspect-video w-full overflow-hidden",
          isVideo
            ? "bg-linear-to-br from-slate-800 to-slate-950"
            : `bg-linear-to-br ${gradientFor(item.id)}`
        )}
      >
        {isVideo ? (
          <div className="flex h-full w-full items-center justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm ring-1 ring-white/30 transition-transform group-hover:scale-110">
              <Play className="h-5 w-5 fill-white text-white" />
            </div>
          </div>
        ) : item.type === "html" ? (
          <div className="flex h-full w-full items-center justify-center">
            <FileText className="h-10 w-10 text-amber-500/50" strokeWidth={1.5} />
          </div>
        ) : item.type === "url" ? (
          <div className="flex h-full w-full items-center justify-center">
            <Globe className="h-10 w-10 text-blue-500/50" strokeWidth={1.5} />
          </div>
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <ImageIcon className="h-10 w-10 text-slate-400/60" strokeWidth={1.5} />
          </div>
        )}

        <span
          className={cn(
            "absolute left-2 top-2 inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-bold tracking-wider",
            badge.cls
          )}
        >
          {badge.label}
        </span>

        {isVideo && item.durationSec != null && (
          <span className="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 font-mono text-[10px] font-medium text-white">
            ▶ {formatDuration(item.durationSec)}
          </span>
        )}

        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
          <Button size="sm" variant="secondary" className="gap-1.5">
            <Eye className="h-4 w-4" />
            Preview
          </Button>
        </div>

        <button
          aria-label="More actions"
          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-md bg-white/90 text-slate-700 opacity-0 shadow-sm transition-opacity group-hover:opacity-100 hover:bg-white dark:bg-slate-800/90 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <MoreVertical className="h-4 w-4" />
        </button>
      </div>

      {/* Meta */}
      <div className="flex flex-1 flex-col gap-2 p-3">
        <div>
          <h3 className="truncate text-sm font-semibold text-foreground" title={item.name}>
            {item.name}
          </h3>
          <p className="text-xs text-muted-foreground tabular-nums">
            {formatSize(item.sizeMb)} · {item.uploadedAt}
          </p>
        </div>

        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {item.tags.slice(0, 3).map((t) => (
              <TagPill key={t} tag={t} />
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between border-t pt-2 text-xs text-muted-foreground">
          <span className="tabular-nums">
            {item.resolution}
          </span>
          <span>
            in {item.usedInPlaylists} playlist{item.usedInPlaylists === 1 ? "" : "s"}
          </span>
        </div>
      </div>
    </article>
  );
}
