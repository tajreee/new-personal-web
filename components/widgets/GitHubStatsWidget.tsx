"use client";

import useSWR from "swr";
import { ArrowUpRight, GitCommitHorizontal, Star } from "lucide-react";
import { getUser, getEvents, countRecentCommits } from "@/lib/github";
import { profile } from "@/config/profile";
import { Card, SectionHeader } from "@/components/ui/primitives";
import { GithubIcon } from "@/components/ui/brand-icons";

function Row({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="flex items-center gap-2 text-[13px] text-fg-secondary">
        <Icon className="size-4 text-fg-muted" />
        {label}
      </span>
      <span className="text-[14px] text-fg">{value}</span>
    </div>
  );
}

export function GitHubStatsWidget() {
  const opts = { revalidateOnFocus: true, refreshInterval: 300_000 };
  const { data: user, isLoading: lu } = useSWR(
    ["gh-user", profile.github],
    () => getUser(profile.github),
    opts,
  );
  const { data: events, isLoading: le } = useSWR(
    ["gh-events", profile.github],
    () => getEvents(profile.github),
    opts,
  );

  const loading = lu || le;
  const v = (n?: number) => (loading ? "·" : (n ?? 0).toLocaleString());

  return (
    <Card className="p-4">
      <SectionHeader title="Aktivitas GitHub" icon={GithubIcon} />
      <div className="mt-2 divide-y divide-line">
        <Row icon={GithubIcon} label="Repositori publik" value={v(user?.public_repos)} />
        <Row
          icon={GitCommitHorizontal}
          label="Commit terbaru"
          value={events ? `${countRecentCommits(events)}` : loading ? "·" : "0"}
        />
        <Row icon={Star} label="Pengikut" value={v(user?.followers)} />
      </div>
      <a
        href={profile.socials.github}
        target="_blank"
        rel="noreferrer"
        className="mt-3 flex items-center justify-center gap-1 rounded-[8px] border border-line py-2 text-[13px] text-fg-secondary transition-colors hover:border-line-strong hover:bg-elevated hover:text-fg"
      >
        Lihat profil
        <ArrowUpRight className="size-4" />
      </a>
    </Card>
  );
}
