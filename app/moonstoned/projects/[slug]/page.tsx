import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JsonLd } from "@/components/json-ld";
import { ProjectPage } from "@/components/project-page";
import { projectBySlug, projectPage, PROJECTS } from "@/lib/projects";
import { metadataFor, pageGraph } from "@/lib/seo";

export const generateStaticParams = () => PROJECTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/moonstoned/projects/[slug]">): Promise<Metadata> {
  const project = projectBySlug((await params).slug);
  return project ? metadataFor(projectPage(project)) : {};
}

// params is read inside Suspense so the page shell does not depend on one URL (instant navigation)
async function Project({ params }: Pick<PageProps<"/moonstoned/projects/[slug]">, "params">) {
  const project = projectBySlug((await params).slug);
  if (!project) notFound();
  return (
    <>
      <JsonLd data={pageGraph(projectPage(project))} />
      <ProjectPage project={project} />
    </>
  );
}

export default function Page({ params }: PageProps<"/moonstoned/projects/[slug]">) {
  return (
    <Suspense fallback={null}>
      <Project params={params} />
    </Suspense>
  );
}
