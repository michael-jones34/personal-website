import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Projects",
  description: "[Projects page placeholder]",
};

const PROJECT_PLACEHOLDERS = [
  { id: "project-1", label: "Project 1" },
  { id: "project-2", label: "Project 2" },
  { id: "project-3", label: "Project 3" },
  { id: "project-4", label: "Project 4" },
];

export default function ProjectsPage() {
  return (
    <div>
      <PageHeader
        title="Projects"
        description="[Short introduction placeholder describing the projects listed below.]"
      />

      <div className="divide-y divide-divider border-t border-divider">
        {PROJECT_PLACEHOLDERS.map((project) => (
          <article key={project.id} className="py-7">
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
              <h2 className="text-lg font-semibold text-racing-green">
                [Project title placeholder — {project.label}]
              </h2>
              <p className="text-sm text-text-muted">[Year]</p>
            </div>

            <p className="mt-2 text-base leading-relaxed text-dark-text">
              [Concise description placeholder covering the problem, personal
              contribution, methods or technologies used, and outcome.]
            </p>

            <p className="mt-3 text-sm text-forest-green">
              [Repository link] &middot; [Write-up or live link]
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
