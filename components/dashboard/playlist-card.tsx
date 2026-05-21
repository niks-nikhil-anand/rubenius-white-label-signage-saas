import Link from "next/link";
import { Clock, Layers, Monitor, MoreHorizontal } from "lucide-react";

import { StatusBadge } from "@/components/dashboard/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  formatPlaylistDuration,
  playlistStatusLabel,
  playlistStatusTone,
  type Playlist,
} from "@/lib/mock-playlists";

export function PlaylistCard({ playlist }: { playlist: Playlist }) {
  return (
    <Card className="flex flex-col">
      <CardContent className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <Link
              href={`/playlists/${playlist.id}`}
              className="text-base font-semibold tracking-tight hover:underline"
            >
              {playlist.name}
            </Link>
            <p className="text-sm text-muted-foreground">{playlist.description}</p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Edit</DropdownMenuItem>
              <DropdownMenuItem>Duplicate</DropdownMenuItem>
              <DropdownMenuItem>Assign to screens</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex flex-wrap gap-2">
          <StatusBadge tone={playlistStatusTone[playlist.status]}>
            {playlistStatusLabel[playlist.status]}
          </StatusBadge>
        </div>

        <dl className="mt-auto grid grid-cols-3 gap-2 border-t pt-4 text-sm">
          <div className="flex flex-col gap-1">
            <dt className="flex items-center gap-1 text-xs text-muted-foreground">
              <Layers className="h-3 w-3" />
              Items
            </dt>
            <dd className="font-medium tabular-nums">{playlist.items}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              Length
            </dt>
            <dd className="font-medium tabular-nums">
              {formatPlaylistDuration(playlist.durationSec)}
            </dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="flex items-center gap-1 text-xs text-muted-foreground">
              <Monitor className="h-3 w-3" />
              Screens
            </dt>
            <dd className="font-medium tabular-nums">{playlist.screensAssigned}</dd>
          </div>
        </dl>

        <div className="text-xs text-muted-foreground">
          Updated {playlist.updatedAt} by {playlist.updatedBy}
        </div>
      </CardContent>
    </Card>
  );
}
