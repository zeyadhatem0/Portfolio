import {
  FaArrowUpRightFromSquare,
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa6";

interface Props {
  github?: string;
  linkedin?: string;
  demo?: string;
}

const buttonBase =
  "inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition duration-300 hover:-translate-y-1 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500";

const outlineButton = `${buttonBase} border border-current/20 hover:bg-current/5`;

export default function ProjectLinks({ github, linkedin, demo }: Props) {
  return (
    <div className="pd-up flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
      {demo && (
        <a
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          className={`${buttonBase} bg-indigo-600 text-white hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-500/30`}
        >
          <FaArrowUpRightFromSquare aria-hidden="true" />
          Live Demo
        </a>
      )}

      {github && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className={outlineButton}
        >
          <FaGithub aria-hidden="true" className="text-lg" />
          GitHub
        </a>
      )}

      {linkedin && (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={outlineButton}
        >
          <FaLinkedinIn aria-hidden="true" className="text-lg" />
          LinkedIn
        </a>
      )}
    </div>
  );
}
