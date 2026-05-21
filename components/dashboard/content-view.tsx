"use client";

import { useMemo, useState } from "react";
import {
  FileText,
  FileVideo,
  Globe,
  Image as ImageIcon,
  LayoutGrid,
  List,
  MoreHorizontal,
  Search,
} from "lucide-react";

import { ContentCard } from "@/components/dashboard/content-card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { TagPill } from "@/components/dashboard/tag-pill";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import {
  formatDuration,
  formatSize,
  type MediaItem,
  type MediaType,
  mediaTypeLabel,
  mediaTypeTone,
} from "@/lib/mock-content";

type View = "grid" | "list";

const typeIcon: Record<MediaType, typeof ImageIcon> = {
  image: ImageIcon,
  video: FileVideo,
  html: FileText,
  url: Globe,
};

export function ContentView({ items }: { items: MediaItem[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<string>("all");
  const [view, setView] = useState<View>("grid");

  const filtered = useMemo(() => {
    return items.filter((m) => {
      if (type !== "all" && m.type !== type) return false;
      if (query) {
        const q = query.toLowerCase();
        if (
          !m.name.toLowerCase().includes(q) &&
          !m.tags.some((t) => t.toLowerCase().includes(q))
        ) {
          return false;
        }
      }
      return true;
    });
  }, [items, query, type]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search files or tags…"
            className="h-9 pl-9"
          />
        </div>
        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="h-9 w-[140px]">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            <SelectItem value="image">Images</SelectItem>
            <SelectItem value="video">Videos</SelectItem>
            <SelectItem value="html">HTML</SelectItem>
            <SelectItem value="url">Web URLs</SelectItem>
          </SelectContent>
        </Select>

        <div className="ml-auto flex items-center gap-3">
          <span className="text-sm text-muted-foreground tabular-nums">
            {filtered.length} of {items.length}
          </span>
          <div className="flex items-center rounded-lg border bg-muted/40 p-0.5">
            <button
              onClick={() => setView("grid")}
              aria-label="Grid view"
              aria-pressed={view === "grid"}
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-md transition-colors",
                view === "grid"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <LayoutGrid className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              onClick={() => setView("list")}
              aria-label="List view"
              aria-pressed={view === "list"}
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-md transition-colors",
                view === "list"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <List className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed bg-muted/20 px-6 py-16 text-center">
          <Search className="h-8 w-8 text-muted-foreground/60" strokeWidth={1.5} />
          <p className="text-sm font-medium">No media match these filters</p>
          <p className="max-w-sm text-xs text-muted-foreground">
            Try a different search term or clear the type filter.
          </p>
        </div>
      ) : view === "grid" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((m) => (
            <ContentCard key={m.id} item={m} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border bg-card shadow-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Tags</TableHead>
                <TableHead>Resolution</TableHead>
                <TableHead className="text-right">Size</TableHead>
                <TableHead className="text-right">Duration</TableHead>
                <TableHead className="text-right">In playlists</TableHead>
                <TableHead>Uploaded</TableHead>
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((m) => {
                const Icon = typeIcon[m.type];
                return (
                  <TableRow key={m.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                          <Icon className="h-4 w-4" strokeWidth={1.75} />
                        </div>
                        <span className="font-medium">{m.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusBadge tone={mediaTypeTone[m.type]}>
                        {mediaTypeLabel[m.type]}
                      </StatusBadge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {m.tags.slice(0, 2).map((t) => (
                          <TagPill key={t} tag={t} />
                        ))}
                        {m.tags.length > 2 && (
                          <span className="text-xs text-muted-foreground">
                            +{m.tags.length - 2}
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground tabular-nums">
                      {m.resolution}
                    </TableCell>
                    <TableCell className="text-right text-sm tabular-nums">
                      {formatSize(m.sizeMb)}
                    </TableCell>
                    <TableCell className="text-right text-sm tabular-nums">
                      {formatDuration(m.durationSec)}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {m.usedInPlaylists}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground tabular-nums">
                      {m.uploadedAt}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Preview</DropdownMenuItem>
                          <DropdownMenuItem>Add to playlist</DropdownMenuItem>
                          <DropdownMenuItem>Rename</DropdownMenuItem>
                          <DropdownMenuItem>Replace file</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
