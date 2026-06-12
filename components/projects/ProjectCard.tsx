import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/config/profile";
import { Card, Badge } from "@/components/ui/primitives";
import { GithubIcon } from "@/components/ui/brand-icons";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="flex flex-col overflow-hidden transition-colors hover:border-line-strong">
      {/* Cover */}
      <div className="flex h-28 items-center justify-center border-b border-line bg-base text-4xl">
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <span aria-hidden>{project.cover ?? "📦"}</span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-[15px] text-fg">{project.title}</h3>
        <p className="mt-1 flex-1 text-[13px] leading-relaxed text-fg-secondary">
          {project.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <Badge key={t} tone="neutral">
              {t}
            </Badge>
          ))}
        </div>

        {project.demo || project.repo ? (
          <div className="mt-4 flex gap-2">
            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="flex flex-1 items-center justify-center gap-1 rounded-[8px] bg-accent px-3 py-2 text-[13px] text-white transition-opacity hover:opacity-90"
              >
                Demo <ArrowUpRight className="size-4" />
              </a>
            ) : null}
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-[8px] border border-line px-3 py-2 text-[13px] text-fg-secondary transition-colors hover:border-line-strong hover:bg-elevated hover:text-fg"
              >
                <GithubIcon className="size-4" /> Kode
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </Card>
  );
}
