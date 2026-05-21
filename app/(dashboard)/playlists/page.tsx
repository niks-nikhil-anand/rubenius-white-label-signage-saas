import { ListVideo, Monitor, Plus } from "lucide-react";

import { MetricCard } from "@/components/dashboard/metric-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { PlaylistCard } from "@/components/dashboard/playlist-card";
import { Button } from "@/components/ui/button";
import { playlists } from "@/lib/mock-playlists";

export default function PlaylistsPage() {
  const live = playlists.filter((p) => p.status === "live").length;
  const draft = playlists.filter((p) => p.status === "draft").length;
  const screensAssigned = playlists.reduce((acc, p) => acc + p.screensAssigned, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Playlists"
        description="Sequenced loops of content that play on your screens."
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            New playlist
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          label="Live playlists"
          value={String(live)}
          icon={ListVideo}
          hint={`${draft} in draft`}
        />
        <MetricCard
          label="Screens with content"
          value={String(screensAssigned)}
          icon={Monitor}
          hint="across all playlists"
        />
        <MetricCard
          label="Avg. loop length"
          value="5m 30s"
          icon={ListVideo}
          hint="time between repeats"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {playlists.map((p) => (
          <PlaylistCard key={p.id} playlist={p} />
        ))}
      </div>
    </div>
  );
}
