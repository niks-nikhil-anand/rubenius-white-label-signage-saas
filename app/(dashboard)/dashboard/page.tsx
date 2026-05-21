import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  CalendarPlus,
  CheckCircle2,
  CloudUpload,
  HardDrive,
  Images,
  ListMusic,
  ListPlus,
  Monitor,
  MonitorUp,
  PlaySquare,
  Upload,
} from "lucide-react";
import Link from "next/link";

import { GreetingBanner } from "@/components/dashboard/greeting-banner";
import { MetricCard } from "@/components/dashboard/metric-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { PlaysTrendChart } from "@/components/dashboard/plays-trend-chart";
import { QuickActionCard } from "@/components/dashboard/quick-action-card";
import { ScreenStatusDonut } from "@/components/dashboard/screen-status-donut";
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
import { cn } from "@/lib/utils";

type ActivityEntry = {
  who: string;
  initials: string;
  avatarTone: string;
  action: string;
  detail: string;
  time: string;
  tone: "success" | "info" | "warning" | "danger";
};

const recentActivity: ActivityEntry[] = [
  {
    who: "Rohit Mehra",
    initials: "RM",
    avatarTone: "bg-linear-to-br from-pink-500 to-rose-500",
    action: "Uploaded",
    detail: "Summer Sale Promo · 84.2 MB",
    time: "12 min ago",
    tone: "info",
  },
  {
    who: "Sandeep Joshi",
    initials: "SJ",
    avatarTone: "bg-linear-to-br from-blue-500 to-indigo-600",
    action: "Scheduled",
    detail: "Summer Sale Takeover · 48 screens · this weekend",
    time: "1 h ago",
    tone: "success",
  },
  {
    who: "System",
    initials: "·",
    avatarTone: "bg-red-500",
    action: "Screen offline",
    detail: "Cinema Foyer 01 hasn't reported in for 3 h",
    time: "3 h ago",
    tone: "danger",
  },
  {
    who: "Neha Pillai",
    initials: "NP",
    avatarTone: "bg-linear-to-br from-emerald-500 to-teal-500",
    action: "Updated",
    detail: "Wayfinding Only playlist · added 2 items",
    time: "Yesterday",
    tone: "info",
  },
  {
    who: "System",
    initials: "·",
    avatarTone: "bg-emerald-500",
    action: "Paired",
    detail: "Luxury Corridor 01 paired and online",
    time: "Yesterday",
    tone: "success",
  },
];

const toneIcon = {
  success: CheckCircle2,
  info: CloudUpload,
  warning: AlertCircle,
  danger: AlertCircle,
} as const;

export default function DashboardOverviewPage() {
  const playsToday = playsLast30Days[playsLast30Days.length - 1]?.plays ?? 0;
  const onlineScreens = screens.filter((s) => s.status === "online").length;
  const offlineScreens = screens.filter((s) => s.status === "offline").length;
  const erroredScreens = screens.filter((s) => s.status === "error").length;
  const syncingScreens = screens.filter((s) => s.status === "syncing").length;
  const livePlaylists = playlists.filter((p) => p.status === "live").length;

  const screenStatus = [
    { name: "Online", value: onlineScreens, tone: "online" as const },
    { name: "Syncing", value: syncingScreens, tone: "syncing" as const },
    { name: "Offline", value: offlineScreens, tone: "offline" as const },
    { name: "Error", value: erroredScreens, tone: "error" as const },
  ].filter((s) => s.value > 0);

  return (
    <div className="space-y-6">
      <GreetingBanner name="Rohit" />

      <PageHeader
        title="Overview"
        description="What's playing right now across Phoenix Mall."
        actions={
          <Button
            asChild
            className="bg-linear-to-r from-indigo-600 to-violet-600 text-white shadow-sm hover:from-indigo-700 hover:to-violet-700"
          >
            <Link href="/content">
              <Upload className="h-4 w-4" />
              Upload media
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Screens online"
          value={`${onlineScreens} / ${screens.length}`}
          icon={Monitor}
          tone="blue"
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
          tone="violet"
          delta={{ value: "+5.6%", direction: "up" }}
          hint="vs yesterday"
        />
        <MetricCard
          label="Active content"
          value={`${livePlaylists} playlists`}
          icon={ListMusic}
          tone="emerald"
          hint={`${mediaItems.length} media assets`}
        />
        <MetricCard
          label="Storage"
          value={`${subscription.storageUsedGb} GB`}
          icon={HardDrive}
          tone="amber"
          progress={{
            value: subscription.storageUsedGb,
            total: subscription.storageGb,
            unit: " GB",
          }}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between">
            <div className="space-y-1">
              <CardTitle>Plays over time</CardTitle>
              <CardDescription>Last 30 days across all screens</CardDescription>
            </div>
            <span className="rounded-full border bg-muted/40 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
              30 days
            </span>
          </CardHeader>
          <CardContent>
            <PlaysTrendChart data={playsLast30Days} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-start justify-between">
            <div className="space-y-1">
              <CardTitle>Screen status</CardTitle>
              <CardDescription>Right now</CardDescription>
            </div>
            <Link
              href="/screens"
              className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              View all
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent>
            <ScreenStatusDonut data={screenStatus} total={screens.length} />
            <ul className="mt-4 space-y-2 text-sm">
              {screenStatus.map((s) => {
                const dot =
                  s.tone === "online"
                    ? "bg-emerald-500"
                    : s.tone === "offline"
                      ? "bg-red-500"
                      : s.tone === "error"
                        ? "bg-amber-500"
                        : "bg-blue-500";
                return (
                  <li key={s.name} className="flex items-center gap-2">
                    <span className={cn("h-2.5 w-2.5 rounded-full", dot)} />
                    <span className="text-muted-foreground">{s.name}</span>
                    <span className="ml-auto font-semibold tabular-nums">{s.value}</span>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between">
            <div className="space-y-1">
              <CardTitle>Top content</CardTitle>
              <CardDescription>By plays in the last 30 days</CardDescription>
            </div>
            <Link
              href="/analytics"
              className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
            >
              Open analytics
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-10">#</TableHead>
                  <TableHead>Content</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Plays</TableHead>
                  <TableHead className="text-right">Play-time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topContent.slice(0, 5).map((c, idx) => {
                  const medal = ["🥇", "🥈", "🥉"][idx];
                  return (
                    <TableRow key={c.name}>
                      <TableCell className="font-mono text-xs text-muted-foreground tabular-nums">
                        {medal ?? String(idx + 1).padStart(2, "0")}
                      </TableCell>
                      <TableCell className="font-medium">{c.name}</TableCell>
                      <TableCell className="text-sm text-muted-foreground capitalize">
                        {c.type}
                      </TableCell>
                      <TableCell className="text-right tabular-nums font-semibold">
                        {formatNumber(c.plays)}
                      </TableCell>
                      <TableCell className="text-right tabular-nums text-muted-foreground">
                        {formatNumber(c.totalDurationMin)} min
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Uptime</CardTitle>
            <CardDescription>Last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <UptimeChart data={screenUptimeLast7Days} />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between">
            <div className="space-y-1">
              <CardTitle>Recent activity</CardTitle>
              <CardDescription>Latest events across the workspace</CardDescription>
            </div>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <ul className="divide-y divide-dashed">
              {recentActivity.map((entry, idx) => {
                const Icon = toneIcon[entry.tone];
                return (
                  <li
                    key={idx}
                    className="-mx-2 flex items-start gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-muted/40 first:pt-0 last:pb-0"
                  >
                    <div
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white",
                        entry.avatarTone
                      )}
                    >
                      {entry.initials === "·" ? (
                        <Icon className="h-4 w-4" />
                      ) : (
                        entry.initials
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold">{entry.who}</span>
                        <StatusBadge tone={entry.tone}>{entry.action}</StatusBadge>
                      </div>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {entry.detail}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {entry.time}
                    </span>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>

        <div className="space-y-3">
          <h3 className="px-1 text-sm font-semibold tracking-tight text-foreground">
            Quick actions
          </h3>
          <QuickActionCard
            href="/content"
            icon={CloudUpload}
            title="Upload content"
            description="Add images, videos, or web URLs"
            tone="blue"
          />
          <QuickActionCard
            href="/playlists"
            icon={ListPlus}
            title="Create playlist"
            description="Build a new content loop"
            tone="violet"
          />
          <QuickActionCard
            href="/screens"
            icon={MonitorUp}
            title="Pair screen"
            description="Connect a new player device"
            tone="emerald"
          />
          <QuickActionCard
            href="/schedules"
            icon={CalendarPlus}
            title="Schedule a playlist"
            description="Set when content goes live"
            tone="amber"
          />
        </div>
      </div>
    </div>
  );
}
