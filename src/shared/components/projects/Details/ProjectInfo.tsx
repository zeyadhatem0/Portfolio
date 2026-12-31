import type { Project } from "@/data/projects";
import ProjectTechStack from "./ProjectTechStack";
import ProjectLinks from "./ProjectLinks";

interface Props {
  project: Project;
}

const delay = (ms: number) => ({
  animationDelay: `${ms}ms`,
});

export default function ProjectInfo({ project }: Props) {
  const { title, subTitle, description, tech } = project;

  return (
    <div
      className={`flex min-w-0 flex-col gap-5 ${
        project.videoLink ? "lg:col-span-2" : ""
      }`}
    >
      <header className="pd-up space-y-2" style={delay(100)}>
        <p className="text-sm font-semibold text-indigo-500">
          {subTitle}
        </p>

        <h1 className="ds-text-3xl font-bold break-words">
          {title}
        </h1>

        <div className="h-1 w-14 rounded-full bg-indigo-500" />
      </header>

      <p
        className="pd-up leading-7 opacity-80 break-words"
        style={delay(200)}
      >
        {description}
      </p>

      {tech?.length > 0 && (
        <ProjectTechStack tech={tech} />
      )}

      <ProjectLinks
        github={project.github}
        linkedin={project.linkedin}
        demo={project.demo}
      />
    </div>
  );
}