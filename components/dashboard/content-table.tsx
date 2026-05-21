"use client";

import { useMemo, useState } from "react";
import { FileVideo, FileText, Globe, Image as ImageIcon, MoreHorizontal, Search } from "lucide-react";

import { StatusBadge } from "@/components/dashboard/status-badge";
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
import {
  formatDuration,
  formatSize,
  type MediaItem,
  type MediaType,
  mediaTypeLabel,
  mediaTypeTone,
} from "@/lib/mock-content";

const typeIcon: Record<MediaType, typeof ImageIcon> = {
  image: ImageIcon,
  video: FileVideo,
  html: FileText,
  url: Globe,
};

export function ContentTable({ items }: { items: MediaItem[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<string>("all");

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
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search media or tags…"
            className="h-9 pl-8"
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
        <span className="ml-auto text-sm text-muted-foreground">
          {filtered.length} of {items.length}
        </span>
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Resolution</TableHead>
              <TableHead className="text-right">Size</TableHead>
              <TableHead className="text-right">Duration</TableHead>
              <TableHead className="text-right">In playlists</TableHead>
              <TableHead>Uploaded</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="h-24 text-center text-sm text-muted-foreground">
                  No media match these filters.
                </TableCell>
              </TableRow>
            )}
            {filtered.map((m) => {
              const Icon = typeIcon[m.type];
              return (
                <TableRow key={m.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted text-muted-foreground">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-medium">{m.name}</div>
                        {m.tags.length > 0 && (
                          <div className="text-xs text-muted-foreground">
                            {m.tags.map((t) => `#${t}`).join(" ")}
                          </div>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <StatusBadge tone={mediaTypeTone[m.type]}>
                      {mediaTypeLabel[m.type]}
                    </StatusBadge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{m.resolution}</TableCell>
                  <TableCell className="text-right text-sm tabular-nums">{formatSize(m.sizeMb)}</TableCell>
                  <TableCell className="text-right text-sm tabular-nums">{formatDuration(m.durationSec)}</TableCell>
                  <TableCell className="text-right tabular-nums">{m.usedInPlaylists}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    <div className="tabular-nums">{m.uploadedAt}</div>
                    <div className="text-xs">{m.uploadedBy}</div>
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
    </div>
  );
}
