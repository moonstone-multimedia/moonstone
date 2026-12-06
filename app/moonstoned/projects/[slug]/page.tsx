import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ProjectPage } from "@/components/project-page";
import { projectBySlug, projectPage, PROJECTS } from "@/lib/projects";
import { metadataFor, pageGraph } from "@/lib/seo";

export const generateStaticParams = () => PROJECTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/moonstoned/projects/[slug]">): Promise<Metadata> {
  const project = projectBySlug((await params).slug);
  return project ? metadataFor(projectPage(project)) : {};
}

export default async function Page({ params }: PageProps<"/moonstoned/projects/[slug]">) {
  const project = projectBySlug((await params).slug);
  if (!project) notFound();
  return (
    <>
      <JsonLd data={pageGraph(projectPage(project))} />
      <ProjectPage project={project} />
    </>
  );
}
