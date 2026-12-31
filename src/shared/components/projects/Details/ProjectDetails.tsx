import type { Project } from "@/data/projects";
import ProjectMedia from "./ProjectMedia";
import ProjectInfo from "./ProjectInfo";

interface Props {
  project: Project;
}

const animations = `
  @keyframes pd-up {
    from { opacity: 0; transform: translateY(18px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes pd-left {
    from { opacity: 0; transform: translateX(-28px) scale(0.97); }
    to { opacity: 1; transform: translateX(0) scale(1); }
  }
  .pd-up { animation: pd-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
  .pd-left { animation: pd-left 0.7s cubic-bezier(0.22, 1, 0.36, 1) both; }

  @media (prefers-reduced-motion: reduce) {
    .pd-up, .pd-left { animation: none; }
  }
`;

export default function ProjectDetails({ project }: Props) {
  return (
    <div className="w-full ds-bg-card rounded-2xl shadow p-6">
      <style>{animations}</style>

      <div
        className={`grid gap-8 items-center ${
          project.videoLink ? "lg:grid-cols-5" : ""
        }`}
      >
        {project.videoLink && (
          <ProjectMedia project={project} />
        )}

        <ProjectInfo project={project} />
      </div>
    </div>
  );
}