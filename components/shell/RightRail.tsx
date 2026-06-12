import { GitHubStatsWidget } from "@/components/widgets/GitHubStatsWidget";
import { TechStackWidget } from "@/components/widgets/TechStackWidget";
import { StatusWidget } from "@/components/widgets/StatusWidget";

export function RightRail() {
  return (
    <div className="flex flex-col gap-4">
      <GitHubStatsWidget />
      <TechStackWidget />
      <StatusWidget />
      <p className="px-1 text-[11px] leading-relaxed text-fg-muted">
        © {new Date().getFullYear()} · Dibuat dengan Next.js & Tailwind.
      </p>
    </div>
  );
}
