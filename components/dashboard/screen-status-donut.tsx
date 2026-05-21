"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

type Datum = { name: string; value: number; tone: "online" | "offline" | "error" | "syncing" };

const colorByTone: Record<Datum["tone"], string> = {
  online: "#10b981",
  offline: "#ef4444",
  error: "#f59e0b",
  syncing: "#3b82f6",
};

export function ScreenStatusDonut({ data, total }: { data: Datum[]; total: number }) {
  return (
    <div className="relative h-[180px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            innerRadius={52}
            outerRadius={78}
            paddingAngle={3}
            stroke="none"
            startAngle={90}
            endAngle={-270}
          >
            {data.map((d, idx) => (
              <Cell key={idx} fill={colorByTone[d.tone]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: "var(--popover)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              fontSize: 12,
              boxShadow: "var(--shadow-dropdown)",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold tabular-nums leading-none">{total}</span>
        <span className="mt-0.5 text-xs text-muted-foreground">Total screens</span>
      </div>
    </div>
  );
}
