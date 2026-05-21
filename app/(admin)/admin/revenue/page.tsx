import Link from "next/link";
import {
  AlertTriangle,
  Calendar,
  IndianRupee,
  RotateCw,
  TrendingUp,
  Users,
} from "lucide-react";

import { MetricCard } from "@/components/admin/metric-card";
import { PageHeader } from "@/components/admin/page-header";
import { RevenueLineChart } from "@/components/admin/revenue-line-chart";
import { StackedRevenueChart } from "@/components/admin/stacked-revenue-chart";
import { StatusBadge } from "@/components/admin/status-badge";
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
import { formatInr } from "@/lib/format";
import { tenants } from "@/lib/mock-tenants";

const stackedData = [
  { month: "Jun", Basic: 84000, Pro: 192000, Enterprise: 136000 },
  { month: "Jul", Basic: 89000, Pro: 208000, Enterprise: 161000 },
  { month: "Aug", Basic: 92000, Pro: 218000, Enterprise: 182000 },
  { month: "Sep", Basic: 96000, Pro: 224000, Enterprise: 191000 },
  { month: "Oct", Basic: 102000, Pro: 238000, Enterprise: 208000 },
  { month: "Nov", Basic: 108000, Pro: 254000, Enterprise: 240000 },
  { month: "Dec", Basic: 112000, Pro: 268000, Enterprise: 255000 },
  { month: "Jan", Basic: 118000, Pro: 285000, Enterprise: 286000 },
  { month: "Feb", Basic: 122000, Pro: 298000, Enterprise: 292000 },
  { month: "Mar", Basic: 128000, Pro: 312000, Enterprise: 318000 },
  { month: "Apr", Basic: 134000, Pro: 326000, Enterprise: 342000 },
  { month: "May", Basic: 142000, Pro: 340000, Enterprise: 365000 },
];

const lineData = [
  { month: "Jun", mrr: 412000, arr: 4944000 },
  { month: "Jul", mrr: 458000, arr: 5496000 },
  { month: "Aug", mrr: 492000, arr: 5904000 },
  { month: "Sep", mrr: 511000, arr: 6132000 },
  { month: "Oct", mrr: 548000, arr: 6576000 },
  { month: "Nov", mrr: 602000, arr: 7224000 },
  { month: "Dec", mrr: 635000, arr: 7620000 },
  { month: "Jan", mrr: 689000, arr: 8268000 },
  { month: "Feb", mrr: 712000, arr: 8544000 },
  { month: "Mar", mrr: 758000, arr: 9096000 },
  { month: "Apr", mrr: 802000, arr: 9624000 },
  { month: "May", mrr: 847000, arr: 10164000 },
];

const failedPayments = [
  {
    id: "INV-2026-0432",
    tenant: "Suresh Motors",
    tenantId: "suresh-motors",
    amount: 18000,
    attemptedAt: "2026-05-18",
    reason: "Card declined",
  },
  {
    id: "INV-2026-0429",
    tenant: "Wellness Studio",
    tenantId: "wellness-studio",
    amount: 3500,
    attemptedAt: "2026-05-17",
    reason: "Insufficient funds",
  },
  {
    id: "INV-2026-0421",
    tenant: "Café Bombay",
    tenantId: "cafe-bombay",
    amount: 8500,
    attemptedAt: "2026-05-15",
    reason: "Card expired",
  },
];

export default function RevenuePage() {
  const totalMrr = tenants.reduce((s, t) => s + t.mrr, 0);
  const totalArr = totalMrr * 12;
  const billingTenants = tenants.filter((t) => t.mrr > 0).length;
  const arpt = billingTenants ? Math.round(totalMrr / billingTenants) : 0;
  const topTenants = [...tenants]
    .filter((t) => t.mrr > 0)
    .sort((a, b) => b.mrr - a.mrr)
    .slice(0, 10);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Revenue"
        description="Recurring revenue, plan mix, and payment health."
        actions={
          <Select defaultValue="12m">
            <SelectTrigger className="h-9 w-[160px]">
              <Calendar className="h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="12m">Last 12 months</SelectItem>
              <SelectItem value="ytd">Year to date</SelectItem>
            </SelectContent>
          </Select>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <MetricCard
          label="Total MRR"
          value={formatInr(totalMrr)}
          icon={IndianRupee}
          delta={{ value: "+5.6%", direction: "up" }}
        />
        <MetricCard
          label="ARR"
          value={formatInr(totalArr)}
          icon={TrendingUp}
          delta={{ value: "+5.6%", direction: "up" }}
        />
        <MetricCard
          label="ARPT"
          value={formatInr(arpt)}
          icon={Users}
          hint={`${billingTenants} billing tenants`}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue by plan</CardTitle>
            <CardDescription>Stacked monthly revenue · INR</CardDescription>
          </CardHeader>
          <CardContent>
            <StackedRevenueChart data={stackedData} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>MRR &amp; ARR trend</CardTitle>
            <CardDescription>Last 12 months</CardDescription>
          </CardHeader>
          <CardContent>
            <RevenueLineChart data={lineData} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top 10 tenants by revenue</CardTitle>
          <CardDescription>Sorted by current MRR</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">#</TableHead>
                <TableHead>Tenant</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead className="text-right">MRR</TableHead>
                <TableHead className="text-right">ARR</TableHead>
                <TableHead className="text-right">Screens</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topTenants.map((t, i) => (
                <TableRow key={t.id}>
                  <TableCell className="text-muted-foreground tabular-nums">{i + 1}</TableCell>
                  <TableCell>
                    <Link href={`/admin/tenants/${t.id}`} className="font-medium hover:underline">
                      {t.name}
                    </Link>
                  </TableCell>
                  <TableCell className="text-sm">{t.plan}</TableCell>
                  <TableCell className="text-right tabular-nums">{formatInr(t.mrr)}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatInr(t.mrr * 12)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{t.screens}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            Failed payments
          </CardTitle>
          <CardDescription>Retry or issue a refund</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Tenant</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Attempted</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {failedPayments.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-mono text-xs">{p.id}</TableCell>
                  <TableCell>
                    <Link href={`/admin/tenants/${p.tenantId}`} className="font-medium hover:underline">
                      {p.tenant}
                    </Link>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{formatInr(p.amount)}</TableCell>
                  <TableCell className="text-sm tabular-nums">{p.attemptedAt}</TableCell>
                  <TableCell>
                    <StatusBadge tone="danger">{p.reason}</StatusBadge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="sm">
                        <RotateCw className="h-3.5 w-3.5" />
                        Retry
                      </Button>
                      <Button variant="ghost" size="sm">
                        Refund
                      </Button>
                    </div>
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
