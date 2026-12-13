import { ArrowUpRight } from "lucide-react";
import { Field, Reveal } from "@/components/interactive/field";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Project } from "@/types/portfolio";
import { ProjectDiagram } from "./diagrams";
import { projects } from "./project-data";
import { NextLink } from "./page-shell";

export function Stack({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {project.tools.map(tool => <li key={tool}><Badge className="text-foreground">{tool}</Badge></li>)}
    </ul>
  );
}

export function ProjectPanel({ project }: { project: Project }) {
  return (
    <Field className={`spotlight rounded-xl border border-border bg-secondary ${project.illustration}-tone`}>
      <ProjectDiagram kind={project.illustration} />
    </Field>
  );
}

function ProjectCard({ project, heading: Heading }: { project: Project; heading: "h2" | "h3" }) {
  return (
    <article className="min-w-0">
      <Field className={`spotlight h-full rounded-xl ${project.illustration}-tone`}>
        <Card className="flex h-full flex-col overflow-hidden bg-secondary p-0 sm:p-0">
          <ProjectDiagram kind={project.illustration} />
          <div className="flex flex-1 flex-col items-start gap-4 border-t border-border p-6 lg:p-8">
            <p className="text-sm text-primary">{project.category}</p>
            <Heading className="text-3xl font-semibold tracking-tight">{project.title}</Heading>
            <p className="prose-copy">{project.description}</p>
            <Stack project={project} />
            <p className="mt-auto text-sm text-muted-foreground">{project.status}{project.status === "Source reviewed" && " · Release unconfirmed"}</p>
            <div className="flex flex-wrap gap-x-6">
              <NextLink href={`/projects/${project.slug}`}>Case study<span className="sr-only"> for {project.title}</span></NextLink>
              <a className="action" href={project.repository.url}>GitHub<span className="sr-only"> for {project.title}</span><ArrowUpRight size={16} aria-hidden /></a>
            </div>
          </div>
        </Card>
      </Field>
    </article>
  );
}

export function ProjectGrid({ featured = false }: { featured?: boolean }) {
  return (
    <Reveal className="grid gap-6 md:grid-cols-2">
      {projects.map(project => <ProjectCard key={project.slug} project={project} heading={featured ? "h3" : "h2"} />)}
    </Reveal>
  );
}

export function FeaturedProjects() {
  return (
    <section id="projects" className="page-section">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <SectionHeading className="section-title">Featured projects</SectionHeading>
        <NextLink href="/projects">All projects</NextLink>
      </div>
      <ProjectGrid featured />
    </section>
  );
}
