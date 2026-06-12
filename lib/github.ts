/**
 * GitHub public API helpers. No token needed for public data.
 * Used client-side via SWR (fetch on load + revalidate).
 */

const API = "https://api.github.com";

export type GitHubUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
};

export type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
};

export type GitHubEvent = {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
  payload: {
    commits?: { sha: string; message: string }[];
    ref?: string;
    ref_type?: string;
    action?: string;
    size?: number;
  };
};

async function gh<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) {
    throw new Error(
      res.status === 404
        ? "Pengguna GitHub tidak ditemukan."
        : res.status === 403
          ? "Batas rate limit GitHub tercapai. Coba lagi nanti."
          : `Gagal memuat data GitHub (${res.status}).`,
    );
  }
  return res.json() as Promise<T>;
}

export type ContribDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type Contributions = {
  total: { lastYear?: number } & Record<string, number | undefined>;
  contributions: ContribDay[];
};

/**
 * Contribution calendar (the green grid on a GitHub profile). The official REST
 * API doesn't expose this without GraphQL + token, so we use a free, CORS-enabled
 * proxy that mirrors the public profile data.
 */
export async function getContributions(username: string): Promise<Contributions> {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
  );
  if (!res.ok) {
    throw new Error(
      res.status === 404
        ? "Pengguna GitHub tidak ditemukan."
        : `Gagal memuat kontribusi (${res.status}).`,
    );
  }
  return res.json() as Promise<Contributions>;
}

export const getUser = (username: string) =>
  gh<GitHubUser>(`/users/${username}`);

export const getEvents = (username: string) =>
  gh<GitHubEvent[]>(`/users/${username}/events/public?per_page=30`);

export const getRepos = (username: string) =>
  gh<GitHubRepo[]>(`/users/${username}/repos?sort=updated&per_page=100`);

/** Total commits visible in the recent public event stream. */
export function countRecentCommits(events: GitHubEvent[]): number {
  return events
    .filter((e) => e.type === "PushEvent")
    .reduce((sum, e) => sum + (e.payload.size ?? e.payload.commits?.length ?? 0), 0);
}

/** Aggregate languages across non-fork repos into sorted [lang, count]. */
export function languageBreakdown(repos: GitHubRepo[]): [string, number][] {
  const counts = new Map<string, number>();
  for (const r of repos) {
    if (r.fork || !r.language) continue;
    counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]);
}

/** A short, human label + verb for an event in the activity feed. */
export function describeEvent(e: GitHubEvent): {
  verb: string;
  detail: string;
} {
  const repo = e.repo.name;
  switch (e.type) {
    case "PushEvent": {
      const n = e.payload.size ?? e.payload.commits?.length ?? 0;
      return {
        verb: `mendorong ${n} commit ke`,
        detail: e.payload.commits?.[0]?.message?.split("\n")[0] ?? repo,
      };
    }
    case "CreateEvent":
      return { verb: `membuat ${e.payload.ref_type ?? "item"} di`, detail: repo };
    case "WatchEvent":
      return { verb: "memberi bintang pada", detail: repo };
    case "ForkEvent":
      return { verb: "mem-fork", detail: repo };
    case "PullRequestEvent":
      return { verb: `${e.payload.action ?? "memperbarui"} pull request di`, detail: repo };
    case "IssuesEvent":
      return { verb: `${e.payload.action ?? "memperbarui"} issue di`, detail: repo };
    case "IssueCommentEvent":
      return { verb: "berkomentar di", detail: repo };
    default:
      return { verb: "beraktivitas di", detail: repo };
  }
}
