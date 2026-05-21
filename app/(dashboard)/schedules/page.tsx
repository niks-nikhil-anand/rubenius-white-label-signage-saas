import { CalendarClock, CalendarPlus, Clock } from "lucide-react";

import { MetricCard } from "@/components/dashboard/metric-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { ScheduleTable } from "@/components/dashboard/schedule-table";
import { Button } from "@/components/ui/button";
import { schedules } from "@/lib/mock-schedules";

export default function SchedulesPage() {
  const active = schedules.filter((s) => s.status === "active").length;
  const upcoming = schedules.filter((s) => s.status === "upcoming").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Schedules"
        description="When and where each playlist runs. Higher priority schedules override lower ones."
        actions={
          <Button>
            <CalendarPlus className="h-4 w-4" />
            New schedule
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          label="Active now"
          value={String(active)}
          icon={Clock}
          hint="playing on screens"
        />
        <MetricCard
          label="Upcoming"
          value={String(upcoming)}
          icon={CalendarClock}
          hint="next 30 days"
        />
        <MetricCard
          label="Conflicts"
          value="0"
          icon={CalendarClock}
          hint="resolved by priority"
        />
      </div>

      <ScheduleTable schedules={schedules} />
    </div>
  );
}
