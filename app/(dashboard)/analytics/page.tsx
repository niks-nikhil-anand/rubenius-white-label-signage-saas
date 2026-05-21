import { Activity, BarChart3, Clock, Download, PlaySquare } from "lucide-react";

import { CategoryMixChart } from "@/components/dashboard/category-mix-chart";
import { MetricCard } from "@/components/dashboard/metric-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { PlaysTrendChart } from "@/components/dashboard/plays-trend-chart";
import { UptimeChart } from "@/components/dashboard/uptime-chart";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  playsByCategory,
  playsLast30Days,
  screenUptimeLast7Days,
  topContent,
} from "@/lib/mock-analytics";
import { formatNumber } from "@/lib/format";

export default function AnalyticsPage() {
  const totalPlays = playsLast30Days.reduce((acc, d) => acc + d.plays, 0);
  const avgUptime =
    screenUptimeLast7Days.reduce((acc, d) => acc + d.uptime, 0) /
    screenUptimeLast7Days.length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Proof-of-play, screen uptime, and content performance."
        actions={
          <Button variant="outline">
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Plays (30 days)"
          value={formatNumber(totalPlays)}
          icon={PlaySquare}
          delta={{ value: "+12.4%", direction: "up" }}
          hint="vs previous 30 days"
        />
        <MetricCard
          label="Avg. screen uptime"
          value={`${avgUptime.toFixed(1)}%`}
          icon={Activity}
          delta={{ value: "+0.3pp", direction: "up" }}
          hint="last 7 days"
        />
        <MetricCard
          label="Play-time"
          value="982 h"
          icon={Clock}
          delta={{ value: "+8.1%", direction: "up" }}
          hint="last 30 days"
        />
        <MetricCard
          label="Avg. plays per screen"
          value="374 /day"
          icon={BarChart3}
          hint="across active screens"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Plays over time</CardTitle>
            <CardDescription>Daily plays · last 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <PlaysTrendChart data={playsLast30Days} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Plays by category</CardTitle>
            <CardDescription>Where airtime went</CardDescription>
          </CardHeader>
          <CardContent>
            <CategoryMixChart data={playsByCategory} />
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
              {playsByCategory.map((c, idx) => (
                <div key={c.name} className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-sm"
                    style={{ background: `var(--chart-${(idx % 5) + 1})` }}
                  />
                  <span className="text-muted-foreground">{c.name}</span>
                  <span className="ml-auto font-medium tabular-nums">
                    {formatNumber(c.value)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Screen uptime</CardTitle>
            <CardDescription>Last 7 days · %</CardDescription>
          </CardHeader>
          <CardContent>
            <UptimeChart data={screenUptimeLast7Days} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Top content</CardTitle>
            <CardDescription>By plays in the last 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Content</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Plays</TableHead>
                  <TableHead className="text-right">Play-time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topContent.map((c) => (
                  <TableRow key={c.name}>
                    <TableCell className="font-medium">{c.name}</TableCell>
                    <TableCell className="text-sm text-muted-foreground capitalize">
                      {c.type}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatNumber(c.plays)}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatNumber(c.totalDurationMin)} min
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
