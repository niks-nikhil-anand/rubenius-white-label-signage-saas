"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Bell, Clock, MoreHorizontal } from "lucide-react";

import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import {
  type Tenant,
  type TenantStatus,
  tenantStatusLabel,
  tenantStatusTone,
} from "@/lib/mock-tenants";

export function SubscriptionTable({ rows }: { rows: Tenant[] }) {
  const [plan, setPlan] = useState("all");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(
    () =>
      rows.filter((r) => {
        if (plan !== "all" && r.plan !== plan) return false;
        if (status !== "all" && r.status !== status) return false;
        return true;
      }),
    [rows, plan, status]
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Select value={plan} onValueChange={setPlan}>
          <SelectTrigger className="h-9 w-[140px]">
            <SelectValue placeholder="Plan" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All plans</SelectItem>
            <SelectItem value="Basic">Basic</SelectItem>
            <SelectItem value="Pro">Pro</SelectItem>
            <SelectItem value="Enterprise">Enterprise</SelectItem>
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="h-9 w-[140px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="trial">Trial</SelectItem>
            <SelectItem value="past_due">Past due</SelectItem>
            <SelectItem value="suspended">Cancelled</SelectItem>
          </SelectContent>
        </Select>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4" />
            Send dunning email
          </Button>
          <Button variant="outline" size="sm">
            <Clock className="h-4 w-4" />
            Extend trial
          </Button>
        </div>
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tenant</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Start date</TableHead>
              <TableHead>Next billing</TableHead>
              <TableHead className="text-right">MRR</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((r) => (
              <TableRow key={r.id}>
                <TableCell>
                  <Link href={`/admin/tenants/${r.id}`} className="font-medium hover:underline">
                    {r.name}
                  </Link>
                </TableCell>
                <TableCell className="text-sm">{r.plan}</TableCell>
                <TableCell>
                  <StatusBadge tone={tenantStatusTone[r.status as TenantStatus]}>
                    {tenantStatusLabel[r.status as TenantStatus]}
                  </StatusBadge>
                </TableCell>
                <TableCell className="text-sm tabular-nums">{r.registeredAt}</TableCell>
                <TableCell className="text-sm tabular-nums">{r.nextBillingAt}</TableCell>
                <TableCell className="text-right tabular-nums">
                  {r.mrr === 0 ? "—" : formatInr(r.mrr)}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Change plan</DropdownMenuItem>
                      <DropdownMenuItem>Retry payment</DropdownMenuItem>
                      <DropdownMenuItem>Send invoice</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive">Cancel subscription</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
