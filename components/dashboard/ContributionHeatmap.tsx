"use client";

import { useMemo, useState } from "react";
import useSWR from "swr";
import { getContributions, type ContribDay } from "@/lib/github";
import { profile } from "@/config/profile";
import { Card, SectionHeader } from "@/components/ui/primitives";
import { GithubIcon } from "@/components/ui/brand-icons";

// Red ramp (per design.md) replacing GitHub's green: empty → accent.
const LEVELS = ["#262626", "#4d1a1a", "#7d2625", "#b03534", "#e24b4a"];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const DOW = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Group flat days into week-columns (rows = day of week, Sun..Sat). */
function toWeeks(days: ContribDay[]): (ContribDay | null)[][] {
  const weeks: (ContribDay | null)[][] = [];
  let week: (ContribDay | null)[] = new Array(7).fill(null);
  for (const day of days) {
    const dow = new Date(day.date).getUTCDay();
    week[dow] = day;
    if (dow === 6) {
      weeks.push(week);
      week = new Array(7).fill(null);
    }
  }
  if (week.some(Boolean)) weeks.push(week);
  return weeks;
}

type Tip = { x: number; y: number; text: string } | null;

export function ContributionHeatmap() {
  const { data, error, isLoading } = useSWR(
    ["gh-contrib", profile.github],
    () => getContributions(profile.github),
    { revalidateOnFocus: true, refreshInterval: 120_000 }, // live: poll tiap 2 menit
  );

  const [tip, setTip] = useState<Tip>(null);

  const weeks = useMemo(() => (data ? toWeeks(data.contributions) : []), [data]);

  // Month label per week column (shown when the month changes).
  const monthLabels = useMemo(() => {
    let prev = -1;
    return weeks.map((w) => {
      const first = w.find(Boolean);
      if (!first) return "";
      const m = new Date(first.date).getUTCMonth();
      if (m !== prev) {
        prev = m;
        return MONTHS[m];
      }
      return "";
    });
  }, [weeks]);

  const cols = weeks.length;
  const total = data?.total.lastYear ?? 0;

  function showTip(e: React.MouseEvent, day: ContribDay) {
    const text =
      day.count === 0
        ? `Tidak ada kontribusi · ${fmtDate(day.date)}`
        : `${day.count} kontribusi · ${fmtDate(day.date)}`;
    setTip({ x: e.clientX, y: e.clientY, text });
  }

  return (
    <Card className="relative p-4 sm:p-5">
      <SectionHeader
        title="Kontribusi GitHub"
        subtitle={
          isLoading
            ? "Memuat…"
            : error
              ? "Gagal memuat"
              : `${total.toLocaleString("id-ID")} kontribusi dalam setahun terakhir`
        }
        icon={GithubIcon}
        action={
          !error && !isLoading ? (
            <span className="flex items-center gap-1.5 text-[11px] text-fg-muted">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              Live
            </span>
          ) : null
        }
      />

      {error ? (
        <p className="mt-4 text-[13px] text-fg-muted">{(error as Error).message}</p>
      ) : isLoading ? (
        <div className="mt-4 h-[140px] animate-pulse rounded-[8px] bg-elevated" />
      ) : (
        <div className="mt-4 grid grid-cols-[auto_1fr] gap-x-2 gap-y-1.5">
          {/* corner spacer */}
          <div />
          {/* month labels */}
          <div
            className="grid"
            style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
          >
            {monthLabels.map((label, i) => (
              <span
                key={i}
                className="overflow-visible whitespace-nowrap text-[10px] text-fg-muted"
              >
                {label}
              </span>
            ))}
          </div>

          {/* day-of-week labels */}
          <div className="grid h-full grid-rows-[repeat(7,minmax(0,1fr))] gap-[3px] pr-1 text-[10px] text-fg-muted">
            {DOW.map((d, i) => (
              <span key={d} className="flex items-center justify-end">
                {i % 2 === 1 ? d : ""}
              </span>
            ))}
          </div>

          {/* contribution cells (column-major: week → day) */}
          <div
            className="grid grid-flow-col grid-rows-[repeat(7,auto)] gap-[3px]"
            style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
            onMouseLeave={() => setTip(null)}
          >
            {weeks.flatMap((week, wi) =>
              week.map((day, di) =>
                day ? (
                  <span
                    key={`${wi}-${di}`}
                    className="aspect-square w-full rounded-[2px] transition-[outline] hover:outline hover:outline-1 hover:outline-fg-muted"
                    style={{ background: LEVELS[day.level] }}
                    onMouseEnter={(e) => showTip(e, day)}
                    onMouseMove={(e) => showTip(e, day)}
                  />
                ) : (
                  <span key={`${wi}-${di}`} className="aspect-square w-full" />
                ),
              ),
            )}
          </div>

          {/* legend */}
          <div />
          <div className="flex items-center justify-end gap-1.5 pt-1 text-[11px] text-fg-muted">
            <span>Sedikit</span>
            {LEVELS.map((bg) => (
              <span
                key={bg}
                className="size-[11px] rounded-[2px]"
                style={{ background: bg }}
              />
            ))}
            <span>Banyak</span>
          </div>
        </div>
      )}

      {/* GitHub-style tooltip */}
      {tip ? (
        <div
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-[calc(100%+8px)] rounded-[6px] border border-line-strong bg-elevated px-2.5 py-1.5 text-[12px] text-fg shadow-lg"
          style={{ left: tip.x, top: tip.y }}
        >
          {tip.text}
        </div>
      ) : null}
    </Card>
  );
}
