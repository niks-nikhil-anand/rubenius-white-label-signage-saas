import Link from "next/link";
import {
  Activity,
  Calendar,
  Download,
  HardDrive,
  MapPin,
  Monitor,
  PlayCircle,
  Server,
} from "lucide-react";

import { ContentMixChart } from "@/components/admin/content-mix-chart";
import { MetricCard } from "@/components/admin/metric-card";
import { PageHeader } from "@/components/admin/page-header";
import { PlatformUsageChart } from "@/components/admin/platform-usage-chart";
import { StatusBadge } from "@/components/admin/status-badge";
import { StorageGrowthChart } from "@/components/admin/storage-growth-chart";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { formatNumber } from "@/lib/format";
import { tenants } from "@/lib/mock-tenants";

const usageData = [
  { date: "Apr 22", screens: 3140, plays: 184, apiCalls: 42 },
  { date: "Apr 29", screens: 3192, plays: 198, apiCalls: 45 },
  { date: "May 06", screens: 3258, plays: 211, apiCalls: 47 },
  { date: "May 13", screens: 3340, plays: 224, apiCalls: 51 },
  { date: "May 20", screens: 3412, plays: 238, apiCalls: 54 },
];

const storageData = [
  { month: "Jun", storage: 0.8 },
  { month: "Jul", storage: 1.0 },
  { month: "Aug", storage: 1.3 },
  { month: "Sep", storage: 1.6 },
  { month: "Oct", storage: 1.9 },
  { month: "Nov", storage: 2.2 },
  { month: "Dec", storage: 2.5 },
  { month: "Jan", storage: 2.9 },
  { month: "Feb", storage: 3.2 },
  { month: "Mar", storage: 3.6 },
  { month: "Apr", storage: 4.0 },
  { month: "May", storage: 4.4 },
];

const contentMix = [
  { type: "Image", count: 12840 },
  { type: "Video", count: 6420 },
  { type: "Slideshow", count: 1840 },
  { type: "HTML", count: 920 },
  { type: "Stream", count: 312 },
];

const regions = [
  { region: "Maharashtra", screens: 982, tenants: 41, uptime: 99.6 },
  { region: "Karnataka", screens: 744, tenants: 32, uptime: 99.4 },
  { region: "Delhi NCR", screens: 612, tenants: 28, uptime: 99.7 },
  { region: "Tamil Nadu", screens: 488, tenants: 22, uptime: 98.9 },
  { region: "Gujarat", screens: 314, tenants: 17, uptime: 99.2 },
  { region: "Telangana", screens: 272, tenants: 14, uptime: 99.0 },
];

const engagementMultipliers = [16.4, 14.2, 13.1, 12.7, 15.8, 13.9, 12.4, 14.6];
const uptimeOffsets = [99.6, 99.4, 98.9, 99.1, 99.7, 98.6, 99.3, 99.0];

export default function AdminAnalyticsPage() {
  const engagement = [...tenants]
    .sort((a, b) => b.screens - a.screens)
    .slice(0, 8)
    .map((t, i) => ({
      ...t,
      avgPlays: Math.round(t.screens * engagementMultipliers[i]),
      uptime: uptimeOffsets[i],
    }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform analytics"
        description="Aggregate usage and health across every tenant."
        actions={
          <div className="flex items-center gap-2">
            <Select defaultValue="30d">
              <SelectTrigger className="h-9 w-[160px]">
                <Calendar className="h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Screens online"
          value={formatNumber(3412)}
          icon={Monitor}
          delta={{ value: "+2.1%", direction: "up" }}
          hint="vs last week"
        />
        <MetricCard
          label="Content plays / day"
          value="238k"
          icon={PlayCircle}
          delta={{ value: "+6.2%", direction: "up" }}
        />
        <MetricCard
          label="API calls / min"
          value="54k"
          icon={Activity}
          delta={{ value: "+5.8%", direction: "up" }}
        />
        <MetricCard
          label="Storage used"
          value="4.4 TB"
          icon={HardDrive}
          delta={{ value: "+9.4%", direction: "up", tone: "negative" }}
          hint="growth this month"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Platform usage trend</CardTitle>
            <CardDescription>Screens, content plays, and API calls</CardDescription>
          </CardHeader>
          <CardContent>
            <PlatformUsageChart data={usageData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System health</CardTitle>
            <CardDescription>Last 24 hours</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <HealthRow
              icon={Server}
              label="API uptime"
              value="99.98%"
              tone="success"
            />
            <HealthRow
              icon={Server}
              label="CDN uptime"
              value="100%"
              tone="success"
            />
            <HealthRow
              icon={Server}
              label="WebSocket"
              value="99.94%"
              tone="success"
            />
            <HealthRow
              icon={Server}
              label="Background jobs"
              value="98.4%"
              tone="warning"
            />
            <HealthRow
              icon={Server}
              label="P95 API latency"
              value="184 ms"
              tone="info"
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Storage growth</CardTitle>
            <CardDescription>Cumulative content storage</CardDescription>
          </CardHeader>
          <CardContent>
            <StorageGrowthChart data={storageData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Content mix</CardTitle>
            <CardDescription>Items by media type</CardDescription>
          </CardHeader>
          <CardContent>
            <ContentMixChart data={contentMix} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top tenants by engagement</CardTitle>
          <CardDescription>Screens, average daily plays, uptime</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tenant</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead className="text-right">Screens</TableHead>
                <TableHead className="text-right">Avg plays / day</TableHead>
                <TableHead className="text-right">Uptime</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {engagement.map((t) => (
                <TableRow key={t.id}>
                  <TableCell>
                    <Link href={`/admin/tenants/${t.id}`} className="font-medium hover:underline">
                      {t.name}
                    </Link>
                  </TableCell>
                  <TableCell className="text-sm">{t.plan}</TableCell>
                  <TableCell className="text-right tabular-nums">{t.screens}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatNumber(t.avgPlays)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {t.uptime.toFixed(1)}%
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            Geographic distribution
          </CardTitle>
          <CardDescription>Screens and tenants by region</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Region</TableHead>
                <TableHead className="text-right">Screens</TableHead>
                <TableHead className="text-right">Tenants</TableHead>
                <TableHead className="text-right">Uptime</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {regions.map((r) => (
                <TableRow key={r.region}>
                  <TableCell className="font-medium">{r.region}</TableCell>
                  <TableCell className="text-right tabular-nums">{r.screens}</TableCell>
                  <TableCell className="text-right tabular-nums">{r.tenants}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {r.uptime.toFixed(1)}%
                  </TableCell>
                  <TableCell>
                    <StatusBadge tone={r.uptime >= 99.5 ? "success" : "warning"}>
                      {r.uptime >= 99.5 ? "Healthy" : "Degraded"}
                    </StatusBadge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

function HealthRow({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: typeof Server;
  label: string;
  value: string;
  tone: "success" | "warning" | "info";
}) {
  const dot =
    tone === "success"
      ? "bg-emerald-500"
      : tone === "warning"
        ? "bg-amber-500"
        : "bg-blue-500";
  return (
    <div className="flex items-center gap-3 text-sm">
      <Icon className="h-4 w-4 text-muted-foreground" />
      <span className="text-muted-foreground">{label}</span>
      <span className={`ml-auto h-2 w-2 rounded-full ${dot}`} />
      <span className="tabular-nums w-16 text-right">{value}</span>
    </div>
  );
}
