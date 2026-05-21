"use client";

import { useMemo, useState } from "react";
import { MoreHorizontal, Search } from "lucide-react";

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
  recurrenceLabel,
  type Schedule,
  type ScheduleStatus,
  scheduleStatusLabel,
  scheduleStatusTone,
} from "@/lib/mock-schedules";

const priorityTone: Record<Schedule["priority"], "neutral" | "info" | "warning"> = {
  low: "neutral",
  normal: "info",
  high: "warning",
};

export function ScheduleTable({ schedules }: { schedules: Schedule[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<string>("all");

  const filtered = useMemo(() => {
    return schedules.filter((s) => {
      if (status !== "all" && s.status !== status) return false;
      if (query) {
        const q = query.toLowerCase();
        if (
          !s.name.toLowerCase().includes(q) &&
          !s.playlist.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [schedules, query, status]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search schedules…"
            className="h-9 pl-8"
          />
        </div>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="h-9 w-[160px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="active">Active now</SelectItem>
            <SelectItem value="upcoming">Upcoming</SelectItem>
            <SelectItem value="ended">Ended</SelectItem>
          </SelectContent>
        </Select>
        <span className="ml-auto text-sm text-muted-foreground">
          {filtered.length} of {schedules.length}
        </span>
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Schedule</TableHead>
              <TableHead>Playlist</TableHead>
              <TableHead>Window</TableHead>
              <TableHead>Day-parts</TableHead>
              <TableHead>Recurrence</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="h-24 text-center text-sm text-muted-foreground">
                  No schedules match these filters.
                </TableCell>
              </TableRow>
            )}
            {filtered.map((s) => (
              <TableRow key={s.id}>
                <TableCell>
                  <div className="font-medium">{s.name}</div>
                  <div className="text-xs text-muted-foreground">{s.screens}</div>
                </TableCell>
                <TableCell className="text-sm">{s.playlist}</TableCell>
                <TableCell className="text-sm text-muted-foreground tabular-nums">
                  <div>{s.startsAt}</div>
                  <div className="text-xs">→ {s.endsAt}</div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground tabular-nums">{s.dayParts}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{recurrenceLabel[s.recurrence]}</TableCell>
                <TableCell>
                  <StatusBadge tone={priorityTone[s.priority]}>
                    {s.priority}
                  </StatusBadge>
                </TableCell>
                <TableCell>
                  <StatusBadge tone={scheduleStatusTone[s.status as ScheduleStatus]}>
                    {scheduleStatusLabel[s.status as ScheduleStatus]}
                  </StatusBadge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edit schedule</DropdownMenuItem>
                      <DropdownMenuItem>Duplicate</DropdownMenuItem>
                      <DropdownMenuItem>Pause</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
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
