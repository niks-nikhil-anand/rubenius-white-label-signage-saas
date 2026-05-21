import { Check, Clock, IndianRupee } from "lucide-react";

import { MetricCard } from "@/components/admin/metric-card";
import { PageHeader } from "@/components/admin/page-header";
import { RefundForm } from "@/components/admin/refund-form";
import { StatusBadge } from "@/components/admin/status-badge";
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
import { formatInr } from "@/lib/format";

const pending = [
  {
    id: "RFD-2026-0042",
    tenant: "BlueOak Salon",
    amount: 2499,
    reason: "Unused trial",
    requestedAt: "2026-05-20",
  },
  {
    id: "RFD-2026-0041",
    tenant: "Suresh Motors",
    amount: 18000,
    reason: "Service downtime",
    requestedAt: "2026-05-19",
  },
];

const completed = [
  {
    id: "RFD-2026-0040",
    tenant: "Café Bombay",
    amount: 8500,
    reason: "Duplicate charge",
    processedAt: "2026-05-17",
    razorpayId: "rfnd_OZ4kP21vN8xQ",
  },
  {
    id: "RFD-2026-0039",
    tenant: "Wellness Studio",
    amount: 3500,
    reason: "Customer request",
    processedAt: "2026-05-14",
    razorpayId: "rfnd_OYW9mLp31aB",
  },
  {
    id: "RFD-2026-0038",
    tenant: "Trinity Academy",
    amount: 6000,
    reason: "Service downtime",
    processedAt: "2026-05-10",
    razorpayId: "rfnd_OY1eQK0gA72",
  },
];

export default function RefundsPage() {
  const pendingTotal = pending.reduce((s, r) => s + r.amount, 0);
  const completedTotal = completed.reduce((s, r) => s + r.amount, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Refunds"
        description="Process and audit Razorpay refunds across tenants."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard label="Pending" value={pending.length.toString()} icon={Clock} />
        <MetricCard label="Pending amount" value={formatInr(pendingTotal)} icon={IndianRupee} />
        <MetricCard label="Refunded this month" value={formatInr(completedTotal)} icon={Check} />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-1">
          <RefundForm />
        </div>

        <div className="space-y-6 xl:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Pending refund requests</CardTitle>
              <CardDescription>Awaiting your approval</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Tenant</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Requested</TableHead>
                    <TableHead />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pending.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="font-mono text-xs">{r.id}</TableCell>
                      <TableCell className="font-medium">{r.tenant}</TableCell>
                      <TableCell className="text-right tabular-nums">{formatInr(r.amount)}</TableCell>
                      <TableCell className="text-sm">{r.reason}</TableCell>
                      <TableCell className="text-sm tabular-nums">{r.requestedAt}</TableCell>
                      <TableCell>
                        <StatusBadge tone="warning">Pending</StatusBadge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Completed refunds</CardTitle>
              <CardDescription>Past 30 days</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Tenant</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Processed</TableHead>
                    <TableHead>Razorpay ref</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {completed.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="font-mono text-xs">{r.id}</TableCell>
                      <TableCell className="font-medium">{r.tenant}</TableCell>
                      <TableCell className="text-right tabular-nums">{formatInr(r.amount)}</TableCell>
                      <TableCell className="text-sm">{r.reason}</TableCell>
                      <TableCell className="text-sm tabular-nums">{r.processedAt}</TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        {r.razorpayId}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
