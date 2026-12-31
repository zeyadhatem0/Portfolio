import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "@/assets/icons/icons";
import useReveal from "@/animations/Reveal";
import { Project } from "@/data/projects";
import { BorderBeam } from "@/components/ui/border-beam";

const linkClass = "ds-text-disabled transition-colors hover:text-indigo-500";

export default function ProjectCard({ project }: { project: Project }) {
  useReveal(".Reveal-Section");
  return (
    <article
      key={project.id}
      className="ds-bg-card flex w-100 max-w-full flex-col overflow-hidden rounded-2xl Reveal-Section"
    >
      <Image
        src={project.image}
        alt={project.title}
        className="h-36 w-full object-cover"
      />

      <div className="flex flex-1 flex-col p-4">
        <h2 className="text-lg font-bold">{project.title}</h2>

        <p className="mt-1 line-clamp-2 text-sm opacity-70">
          {project.description}
        </p>

        {project.tech.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tech.map(({ name, icon: Icon, color }) => (
              <li
                key={name}
                title={name}
                className="ds-border-color flex h-8 w-8 items-center justify-center rounded-lg border transition duration-200 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:bg-indigo-500/10"
              >
                <Icon aria-label={name} className="h-4 w-4" style={{ color }} />
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-center justify-between pt-4">
          <div className="flex items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={linkClass}
              >
                <FaGithub className="h-4 w-4" />
              </a>
            )}

            {project.github && project.demo && (
              <span
                aria-hidden="true"
                className="h-4 w-px bg-black/20 dark:bg-white/20"
              />
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live demo"
                className={linkClass}
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}

            {project.linkedin && (project.github || project.demo) && (
              <span
                aria-hidden="true"
                className="h-4 w-px bg-black/20 dark:bg-white/20"
              />
            )}

            {project.linkedin && (
              <a
                href={project.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={linkClass}
              >
                <FaLinkedinIn className="h-4 w-4" />
              </a>
            )}
          </div>
          <Link
            href={`/project/${project.id}`}
            className="group relative inline-flex items-center gap-1 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-3.5 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-600/30 ring-1 ring-inset ring-white/20 transition duration-300 hover:shadow-lg hover:shadow-violet-600/50 hover:brightness-110"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
            View Details
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
      {/* <BorderBeam
        duration={10}
        size={400}
        borderWidth={3}
        className="from-transparent via-red-500 to-transparent"
      />
      <BorderBeam
        duration={10}
        delay={3}
        size={400}
        borderWidth={4}
        className="from-transparent via-blue-500 to-transparent"
      /> */}
    </article>
  );
}
