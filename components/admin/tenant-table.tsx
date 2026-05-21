"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { MoreHorizontal, Search } from "lucide-react";

import { StatusBadge } from "@/components/admin/status-badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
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
import {
  type Tenant,
  type TenantStatus,
  tenantStatusLabel,
  tenantStatusTone,
} from "@/lib/mock-tenants";
import { formatInr } from "@/lib/format";

type Props = {
  tenants: Tenant[];
};

export function TenantTable({ tenants }: Props) {
  const [query, setQuery] = useState("");
  const [plan, setPlan] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");

  const filtered = useMemo(() => {
    return tenants.filter((t) => {
      if (plan !== "all" && t.plan !== plan) return false;
      if (status !== "all" && t.status !== status) return false;
      if (query) {
        const q = query.toLowerCase();
        if (!t.name.toLowerCase().includes(q) && !t.domain.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [tenants, query, plan, status]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tenants…"
            className="h-9 pl-8"
          />
        </div>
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
            <SelectItem value="suspended">Suspended</SelectItem>
          </SelectContent>
        </Select>
        <span className="ml-auto text-sm text-muted-foreground">
          {filtered.length} of {tenants.length}
        </span>
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tenant</TableHead>
              <TableHead>Domain</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Screens</TableHead>
              <TableHead className="text-right">MRR</TableHead>
              <TableHead>Registered</TableHead>
              <TableHead className="w-12" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="h-24 text-center text-sm text-muted-foreground">
                  No tenants match these filters.
                </TableCell>
              </TableRow>
            )}
            {filtered.map((t) => (
              <TableRow key={t.id}>
                <TableCell>
                  <Link href={`/admin/tenants/${t.id}`} className="font-medium hover:underline">
                    {t.name}
                  </Link>
                  <div className="text-xs text-muted-foreground">{t.contactEmail}</div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{t.domain}</TableCell>
                <TableCell className="text-sm">{t.plan}</TableCell>
                <TableCell>
                  <StatusBadge tone={tenantStatusTone[t.status as TenantStatus]}>
                    {tenantStatusLabel[t.status as TenantStatus]}
                  </StatusBadge>
                </TableCell>
                <TableCell className="text-right tabular-nums">{t.screens}</TableCell>
                <TableCell className="text-right tabular-nums">
                  {t.mrr === 0 ? "—" : formatInr(t.mrr)}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground tabular-nums">
                  {t.registeredAt}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/admin/tenants/${t.id}`}>View details</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>Change plan</DropdownMenuItem>
                      <DropdownMenuItem>Issue refund</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      {t.status === "suspended" ? (
                        <DropdownMenuItem>Reactivate</DropdownMenuItem>
                      ) : (
                        <DropdownMenuItem>Suspend</DropdownMenuItem>
                      )}
                      <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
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
