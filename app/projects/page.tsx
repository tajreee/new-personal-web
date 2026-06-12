import type { Metadata } from "next";
import { profile } from "@/config/profile";
import { ProjectCard } from "@/components/projects/ProjectCard";

export const metadata: Metadata = { title: `Proyek · ${profile.name}` };

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-4 lg:gap-6">
      <header>
        <h1 className="text-[20px] text-fg">Proyek</h1>
        <p className="mt-1 text-[14px] text-fg-secondary">
          Beberapa hal yang pernah saya bangun.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {profile.projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </div>
  );
}
