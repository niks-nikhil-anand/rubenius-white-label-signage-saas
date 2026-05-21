import { CreditCard, Pause, TrendingUp, UserCheck } from "lucide-react";

import { MetricCard } from "@/components/admin/metric-card";
import { PageHeader } from "@/components/admin/page-header";
import { SubscriptionTable } from "@/components/admin/subscription-table";
import { formatInr } from "@/lib/format";
import { tenants } from "@/lib/mock-tenants";

export default function SubscriptionsPage() {
  const active = tenants.filter((t) => t.status === "active").length;
  const trial = tenants.filter((t) => t.status === "trial").length;
  const pastDue = tenants.filter((t) => t.status === "past_due").length;
  const totalMrr = tenants.reduce((sum, t) => sum + t.mrr, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Subscriptions"
        description="Plans, billing cycles, and dunning status across all tenants."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard label="Active" value={active.toString()} icon={UserCheck} />
        <MetricCard label="On trial" value={trial.toString()} icon={TrendingUp} />
        <MetricCard label="Past due" value={pastDue.toString()} icon={Pause} />
        <MetricCard label="Total MRR" value={formatInr(totalMrr)} icon={CreditCard} />
      </div>

      <SubscriptionTable rows={tenants} />
    </div>
  );
}
