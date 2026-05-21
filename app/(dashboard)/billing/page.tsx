import { CreditCard, Download, HardDrive, Monitor, Users } from "lucide-react";

import { MetricCard } from "@/components/dashboard/metric-card";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatusBadge } from "@/components/dashboard/status-badge";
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
import { formatInr } from "@/lib/format";
import {
  invoices,
  invoiceStatusLabel,
  invoiceStatusTone,
  subscription,
} from "@/lib/mock-billing";

function UsageBar({ used, total }: { used: number; total: number }) {
  const pct = Math.min(100, Math.round((used / total) * 100));
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
      <div
        className="h-full rounded-full bg-primary"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Billing"
        description="Plan, usage, and invoice history for this workspace."
        actions={
          <Button variant="outline">Manage plan</Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <span>{subscription.plan} plan</span>
              <StatusBadge tone="success">Active</StatusBadge>
            </CardTitle>
            <CardDescription>
              {subscription.billingCycle} billing · renews on {subscription.nextInvoiceAt}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Monitor className="h-3.5 w-3.5" />
                    Screens
                  </span>
                  <span className="tabular-nums">
                    {subscription.screensUsed}/{subscription.screens}
                  </span>
                </div>
                <UsageBar used={subscription.screensUsed} total={subscription.screens} />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <Users className="h-3.5 w-3.5" />
                    Seats
                  </span>
                  <span className="tabular-nums">
                    {subscription.seatsUsed}/{subscription.seats}
                  </span>
                </div>
                <UsageBar used={subscription.seatsUsed} total={subscription.seats} />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <HardDrive className="h-3.5 w-3.5" />
                    Storage
                  </span>
                  <span className="tabular-nums">
                    {subscription.storageUsedGb}/{subscription.storageGb} GB
                  </span>
                </div>
                <UsageBar used={subscription.storageUsedGb} total={subscription.storageGb} />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border bg-muted/30 px-4 py-3 text-sm">
              <div className="flex items-center gap-3">
                <CreditCard className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">{subscription.paymentMethod}</span>
                <span className="text-muted-foreground">expires 09/28</span>
              </div>
              <Button variant="ghost" size="sm">
                Update payment method
              </Button>
            </div>
          </CardContent>
        </Card>

        <MetricCard
          label="Next invoice"
          value={formatInr(subscription.nextInvoiceAmount)}
          icon={CreditCard}
          hint={`on ${subscription.nextInvoiceAt}`}
        />
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="space-y-1">
            <CardTitle>Invoice history</CardTitle>
            <CardDescription>Last 6 invoices</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4" />
            Download all
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Issued</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-12" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="font-medium">{inv.number}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{inv.period}</TableCell>
                  <TableCell className="text-sm text-muted-foreground tabular-nums">{inv.issuedAt}</TableCell>
                  <TableCell className="text-right tabular-nums">{formatInr(inv.amount)}</TableCell>
                  <TableCell>
                    <StatusBadge tone={invoiceStatusTone[inv.status]}>
                      {invoiceStatusLabel[inv.status]}
                    </StatusBadge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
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
