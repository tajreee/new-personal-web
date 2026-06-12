import { StatRow } from "@/components/dashboard/StatRow";
import { ContributionHeatmap } from "@/components/dashboard/ContributionHeatmap";
import { VisitorChart } from "@/components/dashboard/VisitorChart";
import { GitHubFeed } from "@/components/dashboard/GitHubFeed";
import { ReferrerList } from "@/components/dashboard/ReferrerList";
import { profile } from "@/config/profile";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-4 lg:gap-6">
      <header>
        <h1 className="text-[20px] text-fg">
          Halo, saya {profile.name.split(" ")[0]} 👋
        </h1>
        <p className="mt-1 text-[14px] text-fg-secondary">
          Ringkasan aktivitas dan lalu lintas situs secara sekilas.
        </p>
      </header>

      <StatRow />
      <ContributionHeatmap />
      <VisitorChart />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <GitHubFeed />
        <ReferrerList />
      </div>
    </div>
  );
}
