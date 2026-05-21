import { FilmIcon, FolderPlus, HardDrive, Images, Upload } from "lucide-react";

import { ContentView } from "@/components/dashboard/content-view";
import { MetricCard } from "@/components/dashboard/metric-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { mediaItems } from "@/lib/mock-content";
import { formatNumber } from "@/lib/format";
import { subscription } from "@/lib/mock-billing";

export default function ContentPage() {
  const totalSizeMb = mediaItems.reduce((acc, m) => acc + m.sizeMb, 0);
  const totalSizeGb = totalSizeMb / 1024;
  const videoCount = mediaItems.filter((m) => m.type === "video").length;
  const imageCount = mediaItems.filter((m) => m.type === "image").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Content library"
        description="Images, videos, HTML packages and web URLs you can drop into playlists."
        actions={
          <>
            <Button variant="outline">
              <FolderPlus className="h-4 w-4" />
              New folder
            </Button>
            <Button className="bg-linear-to-r from-indigo-600 to-violet-600 text-white shadow-sm hover:from-indigo-700 hover:to-violet-700">
              <Upload className="h-4 w-4" />
              Upload media
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Total assets"
          value={formatNumber(mediaItems.length)}
          icon={Images}
          tone="blue"
          hint="across all folders"
        />
        <MetricCard
          label="Videos"
          value={formatNumber(videoCount)}
          icon={FilmIcon}
          tone="pink"
          hint={`${imageCount} images`}
        />
        <MetricCard
          label="Uploaded this month"
          value="14"
          icon={Upload}
          tone="violet"
          delta={{ value: "+22%", direction: "up" }}
          hint="vs last month"
        />
        <MetricCard
          label="Storage"
          value={`${totalSizeGb.toFixed(2)} GB`}
          icon={HardDrive}
          tone="amber"
          progress={{
            value: Math.round(totalSizeGb * 10) / 10,
            total: subscription.storageGb,
            unit: " GB",
          }}
        />
      </div>

      <ContentView items={mediaItems} />
    </div>
  );
}
