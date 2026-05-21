import { FolderPlus, HardDrive, Image as ImageIcon, Upload } from "lucide-react";

import { ContentTable } from "@/components/dashboard/content-table";
import { MetricCard } from "@/components/dashboard/metric-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { mediaItems } from "@/lib/mock-content";
import { formatNumber } from "@/lib/format";

export default function ContentPage() {
  const totalSizeMb = mediaItems.reduce((acc, m) => acc + m.sizeMb, 0);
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
            <Button>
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
          icon={ImageIcon}
          hint="across all folders"
        />
        <MetricCard
          label="Videos"
          value={formatNumber(videoCount)}
          icon={ImageIcon}
          hint={`${imageCount} images`}
        />
        <MetricCard
          label="Storage used"
          value={`${(totalSizeMb / 1024).toFixed(2)} GB`}
          icon={HardDrive}
          hint="of 1 TB included"
        />
        <MetricCard
          label="Uploaded this month"
          value="14"
          icon={Upload}
          delta={{ value: "+22%", direction: "up" }}
          hint="vs last month"
        />
      </div>

      <ContentTable items={mediaItems} />
    </div>
  );
}
