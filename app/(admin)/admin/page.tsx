import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  CreditCard,
  IndianRupee,
  Monitor,
  UserPlus,
} from "lucide-react";

import { ChurnChart } from "@/components/admin/churn-chart";
import { MetricCard } from "@/components/admin/metric-card";
import { PageHeader } from "@/components/admin/page-header";
import { RevenueTrendChart } from "@/components/admin/revenue-trend-chart";
import { SubscriptionPieChart } from "@/components/admin/subscription-pie-chart";
import { TenantsTrendChart } from "@/components/admin/tenants-trend-chart";
import { StatusBadge } from "@/components/admin/status-badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatInr } from "@/lib/format";

const revenueData = [
  { month: "Jun", revenue: 412000 },
  { month: "Jul", revenue: 458000 },
  { month: "Aug", revenue: 492000 },
  { month: "Sep", revenue: 511000 },
  { month: "Oct", revenue: 548000 },
  { month: "Nov", revenue: 602000 },
  { month: "Dec", revenue: 635000 },
  { month: "Jan", revenue: 689000 },
  { month: "Feb", revenue: 712000 },
  { month: "Mar", revenue: 758000 },
  { month: "Apr", revenue: 802000 },
  { month: "May", revenue: 847000 },
];

const tenantsData = [
  { month: "Jun", tenants: 84 },
  { month: "Jul", tenants: 91 },
  { month: "Aug", tenants: 98 },
  { month: "Sep", tenants: 107 },
  { month: "Oct", tenants: 116 },
  { month: "Nov", tenants: 128 },
  { month: "Dec", tenants: 139 },
  { month: "Jan", tenants: 151 },
  { month: "Feb", tenants: 164 },
  { month: "Mar", tenants: 178 },
  { month: "Apr", tenants: 192 },
  { month: "May", tenants: 207 },
];

const planDistribution = [
  { name: "Basic", value: 84 },
  { name: "Pro", value: 73 },
  { name: "Enterprise", value: 32 },
  { name: "Trial", value: 18 },
];

const churnData = [
  { month: "Jun", rate: 3.2 },
  { month: "Jul", rate: 2.9 },
  { month: "Aug", rate: 3.5 },
  { month: "Sep", rate: 2.7 },
  { month: "Oct", rate: 2.4 },
  { month: "Nov", rate: 2.1 },
  { month: "Dec", rate: 2.6 },
  { month: "Jan", rate: 2.3 },
  { month: "Feb", rate: 2.0 },
  { month: "Mar", rate: 1.9 },
  { month: "Apr", rate: 2.2 },
  { month: "May", rate: 1.8 },
];

type ActivityEntry = {
  tenant: string;
  action: string;
  detail: string;
  time: string;
  tone: "success" | "info" | "warning" | "danger";
};

const recentActivity: ActivityEntry[] = [
  {
    tenant: "Café Bombay",
    action: "Signed up",
    detail: "Started 14-day trial on Pro",
    time: "12 min ago",
    tone: "info",
  },
  {
    tenant: "Phoenix Mall",
    action: "Upgraded",
    detail: "Pro → Enterprise (annual)",
    time: "1 h ago",
    tone: "success",
  },
  {
    tenant: "Suresh Motors",
    action: "Payment failed",
    detail: "Card declined — retry in 3 days",
    time: "3 h ago",
    tone: "danger",
  },
  {
    tenant: "Wellness Studio",
    action: "Cancelled",
    detail: "Downgraded to Basic last month",
    time: "5 h ago",
    tone: "warning",
  },
  {
    tenant: "Genesis Hospitals",
    action: "Renewed",
    detail: "Enterprise annual — ₹4,80,000",
    time: "Yesterday",
    tone: "success",
  },
  {
    tenant: "BlueOak Salon",
    action: "Refund issued",
    detail: "₹2,499 — unused trial",
    time: "Yesterday",
    tone: "warning",
  },
];

const toneIcon = {
  success: CheckCircle2,
  info: UserPlus,
  warning: AlertCircle,
  danger: AlertCircle,
} as const;

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform overview"
        description="Revenue, tenants, and subscription health across Rubenius."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Total Tenants"
          value="207"
          icon={Building2}
          delta={{ value: "+7.8%", direction: "up" }}
          hint="vs last month"
        />
        <MetricCard
          label="MRR (this month)"
          value={formatInr(847000)}
          icon={IndianRupee}
          delta={{ value: "+5.6%", direction: "up" }}
          hint="vs last month"
        />
        <MetricCard
          label="Active subscriptions"
          value="189"
          icon={CreditCard}
          delta={{ value: "+12", direction: "up" }}
          hint="net new this month"
        />
        <MetricCard
          label="Screens online"
          value="3,412"
          icon={Monitor}
          delta={{ value: "-1.2%", direction: "down", tone: "negative" }}
          hint="across all tenants"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Monthly revenue</CardTitle>
            <CardDescription>Last 12 months · in INR</CardDescription>
          </CardHeader>
          <CardContent>
            <RevenueTrendChart data={revenueData} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Subscription mix</CardTitle>
            <CardDescription>Distribution by plan</CardDescription>
          </CardHeader>
          <CardContent>
            <SubscriptionPieChart data={planDistribution} />
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
              {planDistribution.map((p, idx) => (
                <div key={p.name} className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-sm"
                    style={{ background: `var(--chart-${idx + 1})` }}
                  />
                  <span className="text-muted-foreground">{p.name}</span>
                  <span className="ml-auto font-medium">{p.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>New tenants over time</CardTitle>
            <CardDescription>Cumulative active tenants</CardDescription>
          </CardHeader>
          <CardContent>
            <TenantsTrendChart data={tenantsData} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Churn rate</CardTitle>
            <CardDescription>Monthly cancellation %</CardDescription>
          </CardHeader>
          <CardContent>
            <ChurnChart data={churnData} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="space-y-1">
            <CardTitle>Recent tenant activity</CardTitle>
            <CardDescription>Latest sign-ups, upgrades, and payments</CardDescription>
          </div>
          <a
            href="/admin/tenants"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            View all
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </CardHeader>
        <CardContent>
          <ul className="divide-y">
            {recentActivity.map((entry, idx) => {
              const Icon = toneIcon[entry.tone] ?? Activity;
              return (
                <li key={idx} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium">{entry.tenant}</span>
                      <StatusBadge
                        tone={
                          entry.tone === "danger"
                            ? "danger"
                            : entry.tone === "warning"
                              ? "warning"
                              : entry.tone === "success"
                                ? "success"
                                : "info"
                        }
                      >
                        {entry.action}
                      </StatusBadge>
                    </div>
                    <p className="text-sm text-muted-foreground">{entry.detail}</p>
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
    </div>
  );
}
