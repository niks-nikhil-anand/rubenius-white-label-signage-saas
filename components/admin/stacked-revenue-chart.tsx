"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { formatInrCompact } from "@/lib/format";

type Datum = {
  month: string;
  Basic: number;
  Pro: number;
  Enterprise: number;
};

export function StackedRevenueChart({ data }: { data: Datum[] }) {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
        <XAxis
          dataKey="month"
          stroke="var(--muted-foreground)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="var(--muted-foreground)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => formatInrCompact(v as number)}
        />
        <Tooltip
          cursor={{ fill: "var(--muted)", opacity: 0.4 }}
          contentStyle={{
            background: "var(--popover)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            fontSize: 12,
          }}
          formatter={(value, name) => [formatInrCompact(value as number), name]}
        />
        <Legend
          iconType="square"
          wrapperStyle={{ fontSize: 12 }}
          formatter={(value) => <span className="text-muted-foreground">{value}</span>}
        />
        <Bar dataKey="Basic" stackId="r" fill="var(--chart-3)" />
        <Bar dataKey="Pro" stackId="r" fill="var(--chart-2)" />
        <Bar dataKey="Enterprise" stackId="r" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
