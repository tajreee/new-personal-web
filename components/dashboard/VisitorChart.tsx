"use client";

import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Activity } from "lucide-react";
import { analytics } from "@/lib/analytics-mock";
import { Card, SectionHeader } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

const RANGES = [
  { label: "7H", days: 7 },
  { label: "30H", days: 30 },
  { label: "90H", days: 90 },
] as const;

const fmtDay = (iso: string) =>
  new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "short" });

type TipPayload = { value: number; name: string }[];

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TipPayload;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-[8px] border border-line-strong bg-elevated px-3 py-2 text-[12px] shadow-lg">
      <p className="mb-1 text-fg-muted">{label ? fmtDay(label) : ""}</p>
      {payload.map((p) => (
        <p key={p.name} className="flex items-center justify-between gap-4 text-fg">
          <span className="capitalize text-fg-secondary">
            {p.name === "visitors" ? "Pengunjung" : "Tayangan"}
          </span>
          <span>{p.value.toLocaleString("id-ID")}</span>
        </p>
      ))}
    </div>
  );
}

export function VisitorChart() {
  const [days, setDays] = useState(30);
  const data = useMemo(() => analytics.getVisitorSeries(days), [days]);

  return (
    <Card className="p-4 sm:p-5">
      <SectionHeader
        title="Pengunjung"
        subtitle="Lalu lintas situs (data simulasi)"
        icon={Activity}
        action={
          <div className="flex gap-1 rounded-[8px] border border-line bg-base p-1">
            {RANGES.map((r) => (
              <button
                key={r.days}
                onClick={() => setDays(r.days)}
                className={cn(
                  "rounded-[6px] px-2.5 py-1 text-[12px] transition-colors",
                  days === r.days
                    ? "bg-elevated text-fg"
                    : "text-fg-muted hover:text-fg-secondary",
                )}
              >
                {r.label}
              </button>
            ))}
          </div>
        }
      />

      <div className="mt-4 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%" minHeight={256}>
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid stroke="#2a2a2a" vertical={false} />
            <XAxis
              dataKey="date"
              tickFormatter={fmtDay}
              tick={{ fill: "#8a8a8a", fontSize: 11 }}
              tickLine={false}
              axisLine={{ stroke: "#2a2a2a" }}
              minTickGap={28}
            />
            <YAxis
              tick={{ fill: "#8a8a8a", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              width={40}
            />
            <Tooltip
              content={<ChartTooltip />}
              cursor={{ stroke: "#3a3a3a", strokeWidth: 1 }}
            />
            <Area
              type="monotone"
              dataKey="visitors"
              stroke="#e24b4a"
              strokeWidth={2}
              fill="#e24b4a"
              fillOpacity={0.1}
              activeDot={{ r: 4, fill: "#e24b4a", stroke: "#0d0d0d", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
