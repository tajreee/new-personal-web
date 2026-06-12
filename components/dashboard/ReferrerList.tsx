import { Globe, MonitorSmartphone } from "lucide-react";
import { analytics } from "@/lib/analytics-mock";
import { Card, SectionHeader } from "@/components/ui/primitives";

export function ReferrerList() {
  const referrers = analytics.getReferrers();
  const devices = analytics.getDeviceBreakdown();
  const max = Math.max(...referrers.map((r) => r.visitors));

  return (
    <div className="flex flex-col gap-4">
      <Card className="p-4 sm:p-5">
        <SectionHeader
          title="Sumber lalu lintas"
          subtitle="Data simulasi"
          icon={Globe}
        />
        <ul className="mt-4 space-y-3">
          {referrers.map((r) => (
            <li key={r.source}>
              <div className="mb-1 flex items-center justify-between text-[13px]">
                <span className="text-fg-secondary">{r.source}</span>
                <span className="text-fg-muted">
                  {r.visitors.toLocaleString("id-ID")}
                  <span className="ml-2 text-[11px]">{r.pct}%</span>
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-elevated">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{ width: `${(r.visitors / max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="p-4 sm:p-5">
        <SectionHeader title="Perangkat" icon={MonitorSmartphone} />
        <div className="mt-4 flex h-2.5 w-full overflow-hidden rounded-full bg-elevated">
          {devices.map((d, i) => (
            <div
              key={d.device}
              className="h-full"
              style={{
                width: `${d.pct}%`,
                background: ["#e24b4a", "#8a3a39", "#3a3a3a"][i] ?? "#3a3a3a",
              }}
            />
          ))}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[12px]">
          {devices.map((d, i) => (
            <li key={d.device} className="flex items-center gap-2 text-fg-secondary">
              <span
                className="size-2.5 rounded-[3px]"
                style={{ background: ["#e24b4a", "#8a3a39", "#3a3a3a"][i] ?? "#3a3a3a" }}
              />
              {d.device}
              <span className="text-fg-muted">{d.pct}%</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
