import { TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

export function StatCard({
  label,
  value,
  icon: Icon,
  trendPct,
  hint,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  trendPct?: number;
  hint?: string;
}) {
  const up = (trendPct ?? 0) >= 0;
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <span className="flex size-9 items-center justify-center rounded-[8px] bg-accent-soft text-accent">
          <Icon className="size-[18px]" />
        </span>
        {trendPct !== undefined ? (
          <span
            className={cn(
              "flex items-center gap-1 text-[12px]",
              up ? "text-accent" : "text-fg-muted",
            )}
          >
            {up ? (
              <TrendingUp className="size-3.5" />
            ) : (
              <TrendingDown className="size-3.5" />
            )}
            {up ? "+" : ""}
            {trendPct}%
          </span>
        ) : null}
      </div>
      <div className="mt-3 text-[22px] text-fg">{value}</div>
      <div className="text-[13px] text-fg-secondary">{label}</div>
      {hint ? <div className="mt-1 text-[11px] text-fg-muted">{hint}</div> : null}
    </Card>
  );
}
