"use client";

import useSWR from "swr";
import { GitCommitHorizontal, AlertCircle, RefreshCw } from "lucide-react";
import { getEvents, describeEvent, type GitHubEvent } from "@/lib/github";
import { profile } from "@/config/profile";
import { Card, SectionHeader } from "@/components/ui/primitives";
import { GithubIcon } from "@/components/ui/brand-icons";

const rtf = new Intl.RelativeTimeFormat("id", { numeric: "auto" });
function relative(iso: string): string {
  const sec = (Date.parse(iso) - Date.now()) / 1000;
  const abs = Math.abs(sec);
  if (abs < 60) return rtf.format(Math.round(sec), "second");
  if (abs < 3600) return rtf.format(Math.round(sec / 60), "minute");
  if (abs < 86400) return rtf.format(Math.round(sec / 3600), "hour");
  if (abs < 604800) return rtf.format(Math.round(sec / 86400), "day");
  if (abs < 2629800) return rtf.format(Math.round(sec / 604800), "week");
  if (abs < 31557600) return rtf.format(Math.round(sec / 2629800), "month");
  return rtf.format(Math.round(sec / 31557600), "year");
}

function FeedItem({ event }: { event: GitHubEvent }) {
  const { verb, detail } = describeEvent(event);
  return (
    <li className="relative flex gap-3 pb-4 last:pb-0">
      {/* timeline rail */}
      <div className="flex flex-col items-center">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line bg-base text-fg-muted">
          <GitCommitHorizontal className="size-4" />
        </span>
        <span className="mt-1 w-px flex-1 bg-line last:hidden" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[13px] leading-snug text-fg-secondary">
          {verb}{" "}
          <a
            href={`https://github.com/${event.repo.name}`}
            target="_blank"
            rel="noreferrer"
            className="text-fg hover:text-accent"
          >
            {event.repo.name.split("/")[1]}
          </a>
        </p>
        {event.type === "PushEvent" ? (
          <p className="mt-0.5 truncate text-[12px] text-fg-muted">“{detail}”</p>
        ) : null}
        <p className="mt-0.5 text-[11px] text-fg-muted">{relative(event.created_at)}</p>
      </div>
    </li>
  );
}

function Skeleton() {
  return (
    <ul className="mt-4 space-y-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <li key={i} className="flex animate-pulse gap-3">
          <span className="size-8 rounded-full bg-elevated" />
          <div className="flex-1 space-y-2 py-1">
            <div className="h-3 w-3/4 rounded bg-elevated" />
            <div className="h-2.5 w-1/3 rounded bg-elevated" />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function GitHubFeed() {
  const { data, error, isLoading, mutate } = useSWR(
    ["gh-feed", profile.github],
    () => getEvents(profile.github),
    { revalidateOnFocus: true, refreshInterval: 300_000 },
  );

  const events = (data ?? []).filter((e) =>
    ["PushEvent", "CreateEvent", "PullRequestEvent", "IssuesEvent", "WatchEvent", "ForkEvent"].includes(
      e.type,
    ),
  );

  return (
    <Card className="p-4 sm:p-5">
      <SectionHeader
        title="Aktivitas terbaru"
        subtitle={`@${profile.github} di GitHub`}
        icon={GithubIcon}
        action={
          <button
            onClick={() => mutate()}
            aria-label="Muat ulang"
            className="flex size-8 items-center justify-center rounded-[8px] border border-line text-fg-muted transition-colors hover:bg-elevated hover:text-fg"
          >
            <RefreshCw className="size-4" />
          </button>
        }
      />

      {isLoading ? (
        <Skeleton />
      ) : error ? (
        <div className="mt-4 flex items-start gap-2 rounded-[8px] border border-line bg-base p-3 text-[13px] text-fg-secondary">
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-accent" />
          <span>
            {(error as Error).message} Pastikan username GitHub di{" "}
            <code className="text-fg-muted">config/profile.ts</code> sudah benar.
          </span>
        </div>
      ) : events.length === 0 ? (
        <p className="mt-4 text-[13px] text-fg-muted">
          Belum ada aktivitas publik terbaru.
        </p>
      ) : (
        <ul className="mt-4">
          {events.slice(0, 8).map((e) => (
            <FeedItem key={e.id} event={e} />
          ))}
        </ul>
      )}
    </Card>
  );
}
