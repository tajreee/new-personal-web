"use client";

import useSWR from "swr";
import { Users, CalendarDays, Flame, FolderGit2 } from "lucide-react";
import { analytics } from "@/lib/analytics-mock";
import { getUser, getContributions } from "@/lib/github";
import { profile } from "@/config/profile";
import { StatCard } from "./StatCard";

export function StatRow() {
  const summary = analytics.getSummary();
  const { data: user } = useSWR(
    ["gh-user", profile.github],
    () => getUser(profile.github),
    { revalidateOnFocus: true, refreshInterval: 300_000 },
  );
  const { data: contrib } = useSWR(
    ["gh-contrib", profile.github],
    () => getContributions(profile.github),
    { revalidateOnFocus: true, refreshInterval: 120_000 },
  );

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <StatCard
        label="Pengunjung (30 hari)"
        value={summary.totalVisitors.toLocaleString("id-ID")}
        icon={Users}
        trendPct={summary.trendPct}
        hint={`Rata-rata ${summary.avgPerDay}/hari`}
      />
      <StatCard
        label="Pengunjung hari ini"
        value={summary.today.toLocaleString("id-ID")}
        icon={CalendarDays}
        hint="Diperbarui realtime"
      />
      <StatCard
        label="Kontribusi (1 thn)"
        value={contrib ? (contrib.total.lastYear ?? 0).toLocaleString("id-ID") : "·"}
        icon={Flame}
        hint="Setahun terakhir"
      />
      <StatCard
        label="Repositori publik"
        value={user ? user.public_repos.toLocaleString("id-ID") : "·"}
        icon={FolderGit2}
        hint="GitHub"
      />
    </div>
  );
}
