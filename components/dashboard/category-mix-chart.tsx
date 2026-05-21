"use client";

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { formatNumber } from "@/lib/format";

type Datum = { name: string; value: number };

export function CategoryMixChart({ data }: { data: Datum[] }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={48}
          outerRadius={80}
          paddingAngle={2}
        >
          {data.map((_, idx) => (
            <Cell key={idx} fill={`var(--chart-${(idx % 5) + 1})`} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            background: "var(--popover)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            fontSize: 12,
          }}
          formatter={(value, name) => [formatNumber(value as number), name as string]}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
