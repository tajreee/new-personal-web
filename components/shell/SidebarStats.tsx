"use client";

import useSWR from "swr";
import { getUser } from "@/lib/github";
import { profile } from "@/config/profile";

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col items-center gap-0.5 px-2 py-1">
      <span className="text-[15px] text-fg">{value}</span>
      <span className="text-[11px] text-fg-muted">{label}</span>
    </div>
  );
}

export function SidebarStats() {
  const { data, isLoading } = useSWR(
    ["gh-user", profile.github],
    () => getUser(profile.github),
    { revalidateOnFocus: true, refreshInterval: 300_000 },
  );

  const val = (n?: number) => (isLoading ? "·" : (n ?? "—").toLocaleString());

  return (
    <div className="grid grid-cols-3 divide-x divide-line rounded-[8px] border border-line bg-base/40">
      <Stat label="Repo" value={val(data?.public_repos)} />
      <Stat label="Pengikut" value={val(data?.followers)} />
      <Stat label="Mengikuti" value={val(data?.following)} />
    </div>
  );
}
