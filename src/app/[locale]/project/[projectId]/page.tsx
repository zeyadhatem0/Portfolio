import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

import ImagesCards from "@/shared/components/projects/ImagesCards";
import ProjectDetails from "@/shared/components/projects/Details/ProjectDetails";

interface Props {
  params: Promise<{
    projectId: string;
  }>;
}

export default async function Page({ params }: Props) {
  const { projectId } = await params;

  const project = projects.find((project) => project.id === Number(projectId));

  if (!project) notFound();

  return (
    <div className="px-6 md:px-28 pt-30 pb-15 space-y-10">
      <ProjectDetails project={project} />

      {/* <ImagesCards /> */}
    </div>
  );
}
