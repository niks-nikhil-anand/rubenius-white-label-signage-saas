import { AlertCircle, Monitor, Plus, Wifi } from "lucide-react";

import { MetricCard } from "@/components/dashboard/metric-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { ScreenTable } from "@/components/dashboard/screen-table";
import { Button } from "@/components/ui/button";
import { screens } from "@/lib/mock-screens";

export default function ScreensPage() {
  const online = screens.filter((s) => s.status === "online").length;
  const offline = screens.filter((s) => s.status === "offline").length;
  const errored = screens.filter((s) => s.status === "error").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Screens"
        description="Devices paired to this workspace. Status updates every 30 seconds."
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            Pair screen
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Total screens"
          value={String(screens.length)}
          icon={Monitor}
          hint="paired to workspace"
        />
        <MetricCard
          label="Online"
          value={String(online)}
          icon={Wifi}
          delta={{ value: `${Math.round((online / screens.length) * 100)}%`, direction: "up" }}
          hint="of total"
        />
        <MetricCard
          label="Offline"
          value={String(offline)}
          icon={Monitor}
          hint="not reporting in"
        />
        <MetricCard
          label="Needs attention"
          value={String(errored)}
          icon={AlertCircle}
          delta={errored > 0 ? { value: `${errored}`, direction: "up", tone: "negative" } : undefined}
          hint="device errors"
        />
      </div>

      <ScreenTable screens={screens} />
    </div>
  );
}
