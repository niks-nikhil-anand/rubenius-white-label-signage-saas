"use client";

import { useMemo, useState } from "react";
import { MoreHorizontal, RectangleHorizontal, RectangleVertical, Search } from "lucide-react";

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
  type Screen,
  type ScreenStatus,
  screenStatusLabel,
  screenStatusTone,
} from "@/lib/mock-screens";

export function ScreenTable({ screens }: { screens: Screen[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<string>("all");

  const filtered = useMemo(() => {
    return screens.filter((s) => {
      if (status !== "all" && s.status !== status) return false;
      if (query) {
        const q = query.toLowerCase();
        if (
          !s.name.toLowerCase().includes(q) &&
          !s.location.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [screens, query, status]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search screens…"
            className="h-9 pl-8"
          />
        </div>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="h-9 w-[140px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="online">Online</SelectItem>
            <SelectItem value="syncing">Syncing</SelectItem>
            <SelectItem value="offline">Offline</SelectItem>
            <SelectItem value="error">Error</SelectItem>
          </SelectContent>
        </Select>
        <span className="ml-auto text-sm text-muted-foreground">
          {filtered.length} of {screens.length}
        </span>
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Screen</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Orientation</TableHead>
              <TableHead>Resolution</TableHead>
              <TableHead>Now playing</TableHead>
              <TableHead>Last seen</TableHead>
              <TableHead>Device</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="h-24 text-center text-sm text-muted-foreground">
                  No screens match these filters.
                </TableCell>
              </TableRow>
            )}
            {filtered.map((s) => (
              <TableRow key={s.id}>
                <TableCell>
                  <div className="font-medium">{s.name}</div>
                  <div className="text-xs text-muted-foreground">{s.location}</div>
                </TableCell>
                <TableCell>
                  <StatusBadge tone={screenStatusTone[s.status as ScreenStatus]}>
                    <span className="flex items-center gap-1.5">
                      <span
                        className={
                          s.status === "online"
                            ? "h-1.5 w-1.5 rounded-full bg-emerald-500"
                            : s.status === "error"
                              ? "h-1.5 w-1.5 rounded-full bg-red-500"
                              : s.status === "syncing"
                                ? "h-1.5 w-1.5 rounded-full bg-blue-500"
                                : "h-1.5 w-1.5 rounded-full bg-muted-foreground"
                        }
                      />
                      {screenStatusLabel[s.status as ScreenStatus]}
                    </span>
                  </StatusBadge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    {s.orientation === "landscape" ? (
                      <RectangleHorizontal className="h-3.5 w-3.5" />
                    ) : (
                      <RectangleVertical className="h-3.5 w-3.5" />
                    )}
                    {s.orientation === "landscape" ? "Landscape" : "Portrait"}
                  </span>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground tabular-nums">{s.resolution}</TableCell>
                <TableCell className="text-sm">
                  {s.currentPlaylist ?? <span className="text-muted-foreground">—</span>}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{s.lastSeen}</TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  <div>{s.device}</div>
                  <div className="text-xs">{s.version}</div>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Open remote screenshot</DropdownMenuItem>
                      <DropdownMenuItem>Assign playlist</DropdownMenuItem>
                      <DropdownMenuItem>Restart device</DropdownMenuItem>
                      <DropdownMenuItem>Push update</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive">Unpair</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
