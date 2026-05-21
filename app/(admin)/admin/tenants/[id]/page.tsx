import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CreditCard,
  HardDrive,
  Image as ImageIcon,
  Monitor,
  Pause,
  Play,
  Trash2,
  Undo2,
} from "lucide-react";

import { PageHeader } from "@/components/admin/page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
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
  getTenant,
  tenantStatusLabel,
  tenantStatusTone,
} from "@/lib/mock-tenants";

const tenantUsers = [
  { name: "Rohit Mehra", email: "rohit@phoenixmall.in", role: "Tenant Admin", lastLogin: "12 min ago" },
  { name: "Anita Desai", email: "anita@phoenixmall.in", role: "Editor", lastLogin: "2 h ago" },
  { name: "Suresh Pillai", email: "suresh@phoenixmall.in", role: "Editor", lastLogin: "Yesterday" },
];

const billingHistory = [
  { invoice: "INV-2026-0421", date: "2026-05-01", amount: 120000, status: "Paid" },
  { invoice: "INV-2026-0382", date: "2026-04-01", amount: 120000, status: "Paid" },
  { invoice: "INV-2026-0341", date: "2026-03-01", amount: 120000, status: "Paid" },
  { invoice: "INV-2026-0298", date: "2026-02-01", amount: 120000, status: "Paid" },
];

export default async function TenantDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tenant = getTenant(id);
  if (!tenant) notFound();

  const storagePct = Math.round((tenant.storageUsedGb / tenant.storageQuotaGb) * 100);

  return (
    <div className="space-y-6">
      <Link
        href="/admin/tenants"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to tenants
      </Link>

      <PageHeader
        title={tenant.name}
        description={tenant.domain}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline">
              <CreditCard className="h-4 w-4" />
              Change plan
            </Button>
            <Button variant="outline">
              <Undo2 className="h-4 w-4" />
              Issue refund
            </Button>
            {tenant.status === "suspended" ? (
              <Button variant="outline">
                <Play className="h-4 w-4" />
                Reactivate
              </Button>
            ) : (
              <Button variant="outline">
                <Pause className="h-4 w-4" />
                Suspend
              </Button>
            )}
            <Button variant="destructive">
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <div className="text-xs text-muted-foreground">Status</div>
              <div className="mt-1">
                <StatusBadge tone={tenantStatusTone[tenant.status]}>
                  {tenantStatusLabel[tenant.status]}
                </StatusBadge>
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Plan</div>
              <div className="mt-1 text-sm font-medium">{tenant.plan}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">MRR</div>
              <div className="mt-1 text-sm font-medium tabular-nums">
                {tenant.mrr === 0 ? "—" : formatInr(tenant.mrr)}
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Registered</div>
              <div className="mt-1 text-sm font-medium tabular-nums">
                {tenant.registeredAt}
              </div>
            </div>
            <div className="col-span-2">
              <div className="text-xs text-muted-foreground">Primary contact</div>
              <div className="mt-1 text-sm font-medium">{tenant.contactName}</div>
              <div className="text-xs text-muted-foreground">{tenant.contactEmail}</div>
            </div>
            <div className="col-span-2">
              <div className="text-xs text-muted-foreground">Next billing</div>
              <div className="mt-1 text-sm font-medium tabular-nums">
                {tenant.nextBillingAt}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Usage</CardTitle>
            <CardDescription>Current cycle</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Stat icon={Monitor} label="Screens" value={tenant.screens.toString()} />
            <Stat icon={ImageIcon} label="Content items" value={tenant.contentItems.toString()} />
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-sm">
                <HardDrive className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">Storage</span>
                <span className="ml-auto tabular-nums">
                  {tenant.storageUsedGb} / {tenant.storageQuotaGb} GB
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${Math.min(storagePct, 100)}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Users</CardTitle>
            <CardDescription>People with access to this tenant</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Last login</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tenantUsers.map((u) => (
                  <TableRow key={u.email}>
                    <TableCell>
                      <div className="font-medium">{u.name}</div>
                      <div className="text-xs text-muted-foreground">{u.email}</div>
                    </TableCell>
                    <TableCell className="text-sm">{u.role}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{u.lastLogin}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent invoices</CardTitle>
            <CardDescription>Last 4 months</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {billingHistory.map((b) => (
                  <TableRow key={b.invoice}>
                    <TableCell className="font-mono text-xs">{b.invoice}</TableCell>
                    <TableCell className="text-sm tabular-nums">{b.date}</TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatInr(b.amount)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge tone="success">{b.status}</StatusBadge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Separator />
      <p className="text-xs text-muted-foreground">
        Tenant ID: <span className="font-mono">{tenant.id}</span>
      </p>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Monitor;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <Icon className="h-4 w-4 text-muted-foreground" />
      <span className="text-muted-foreground">{label}</span>
      <span className="ml-auto tabular-nums">{value}</span>
    </div>
  );
}
