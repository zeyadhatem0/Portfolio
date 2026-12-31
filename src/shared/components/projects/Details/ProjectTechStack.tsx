import type { Project } from "@/data/projects";

interface Props {
  tech: Project["tech"];
}

const delay = (ms: number) => ({
  animationDelay: `${ms}ms`,
});

export default function ProjectTechStack({ tech }: Props) {
  return (
    <div className="pd-up space-y-3" style={delay(300)}>
      <h2 className="font-semibold">Tech Stack</h2>

      <ul className="flex flex-wrap gap-2">
        {tech.map(({ name, icon: Icon, color }, index) => (
          <li
            key={name}
            className="pd-up"
            style={delay(350 + index * 60)}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-500">
              <Icon aria-hidden="true" style={{ color }} />
              {name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}