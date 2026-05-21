import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  HardDrive,
  ListVideo,
  Monitor,
  PlaySquare,
  Upload,
} from "lucide-react";
import Link from "next/link";

import { MetricCard } from "@/components/dashboard/metric-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { PlaysTrendChart } from "@/components/dashboard/plays-trend-chart";
import { StatusBadge } from "@/components/dashboard/status-badge";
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
  playsLast30Days,
  screenUptimeLast7Days,
  topContent,
} from "@/lib/mock-analytics";
import { subscription } from "@/lib/mock-billing";
import { mediaItems } from "@/lib/mock-content";
import { playlists } from "@/lib/mock-playlists";
import { screens } from "@/lib/mock-screens";
import { formatNumber } from "@/lib/format";

type ActivityEntry = {
  who: string;
  action: string;
  detail: string;
  time: string;
  tone: "success" | "info" | "warning" | "danger";
};

const recentActivity: ActivityEntry[] = [
  {
    who: "Rohit Mehra",
    action: "Uploaded",
    detail: "Summer Sale Promo · 84.2 MB",
    time: "12 min ago",
    tone: "info",
  },
  {
    who: "Sandeep Joshi",
    action: "Scheduled",
    detail: "Summer Sale Takeover · 48 screens · this weekend",
    time: "1 h ago",
    tone: "success",
  },
  {
    who: "System",
    action: "Screen offline",
    detail: "Cinema Foyer 01 hasn't reported in for 3 h",
    time: "3 h ago",
    tone: "danger",
  },
  {
    who: "Neha Pillai",
    action: "Updated",
    detail: "Wayfinding Only playlist · added 2 items",
    time: "Yesterday",
    tone: "info",
  },
  {
    who: "System",
    action: "Pairing",
    detail: "Luxury Corridor 01 paired and online",
    time: "Yesterday",
    tone: "success",
  },
];

const toneIcon = {
  success: CheckCircle2,
  info: Upload,
  warning: AlertCircle,
  danger: AlertCircle,
} as const;

export default function DashboardOverviewPage() {
  const playsToday = playsLast30Days[playsLast30Days.length - 1]?.plays ?? 0;
  const onlineScreens = screens.filter((s) => s.status === "online").length;
  const livePlaylists = playlists.filter((p) => p.status === "live").length;
  const storagePct = Math.round(
    (subscription.storageUsedGb / subscription.storageGb) * 100
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Overview"
        description="What's playing right now across Phoenix Mall."
        actions={
          <>
            <Button variant="outline" asChild>
              <Link href="/screens">Manage screens</Link>
            </Button>
            <Button asChild>
              <Link href="/content">
                <Upload className="h-4 w-4" />
                Upload media
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Screens online"
          value={`${onlineScreens} / ${screens.length}`}
          icon={Monitor}
          delta={{
            value: `${Math.round((onlineScreens / screens.length) * 100)}%`,
            direction: "up",
          }}
          hint="reporting in"
        />
        <MetricCard
          label="Plays today"
          value={formatNumber(playsToday)}
          icon={PlaySquare}
          delta={{ value: "+5.6%", direction: "up" }}
          hint="vs yesterday"
        />
        <MetricCard
          label="Live playlists"
          value={String(livePlaylists)}
          icon={ListVideo}
          hint={`${mediaItems.length} media assets`}
        />
        <MetricCard
          label="Storage used"
          value={`${subscription.storageUsedGb} GB`}
          icon={HardDrive}
          delta={{ value: `${storagePct}%`, direction: "up" }}
          hint={`of ${subscription.storageGb} GB included`}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Plays over time</CardTitle>
            <CardDescription>Last 30 days across all screens</CardDescription>
          </CardHeader>
          <CardContent>
            <PlaysTrendChart data={playsLast30Days} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Screen uptime</CardTitle>
            <CardDescription>Last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <UptimeChart data={screenUptimeLast7Days} />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="space-y-1">
              <CardTitle>Top content</CardTitle>
              <CardDescription>By plays in the last 30 days</CardDescription>
            </div>
            <Link
              href="/analytics"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
            >
              Open analytics
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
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
                {topContent.slice(0, 5).map((c) => (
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

        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
            <CardDescription>Latest events across the workspace</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="divide-y">
              {recentActivity.map((entry, idx) => {
                const Icon = toneIcon[entry.tone] ?? Activity;
                return (
                  <li
                    key={idx}
                    className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-medium">{entry.who}</span>
                        <StatusBadge tone={entry.tone}>{entry.action}</StatusBadge>
                      </div>
                      <p className="text-sm text-muted-foreground">{entry.detail}</p>
                      <span className="text-xs text-muted-foreground">{entry.time}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
