import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { projects } from "@/features/portfolio/project-data";
import { PageShell, pageMetadata, NextLink } from "@/features/portfolio/page-shell";
import { ProjectPanel, Stack } from "@/features/portfolio/projects";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  return projects.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">) {
  const project = await getProject(props);
  return pageMetadata(project.title, project.description);
}

export default async function CaseStudy(props: PageProps<"/projects/[slug]">) {
  const project = await getProject(props);
  return (
    <PageShell title={project.title} label={project.category} intro={project.description}>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <ProjectPanel project={project} />
        <div className="space-y-5">
          <h2 className="section-title">The problem</h2>
          <p className="prose-copy">{project.problem}</p>
          <p>{project.goal}</p>
          <Stack project={project} />
          <a className="action text-primary" href={project.repository.url}>
            View on GitHub <ArrowUpRight size={17} aria-hidden />
          </a>
          {project.demo?.verification === "verified" &&
            <a className="action ml-4" href={project.demo.url}>Live demo <ArrowUpRight size={17} aria-hidden /></a>}
        </div>
      </div>
      {project.screenshot && <Image {...project.screenshot} alt={project.screenshot.alt} width={1200} height={720} />}
      <section className="mt-16">
        <h2 className="section-title">How it works</h2>
        <ol className="workflow">
          {project.workflow.map(step => <li key={step}>{step}</li>)}
        </ol>
        <div className="grid gap-8 md:grid-cols-3">
          {project.features.filter(feature => feature.verification === "verified").map(feature => (
            <div key={feature.title}>
              <h3 className="mb-3 text-xl font-semibold">{feature.title}</h3>
              <p className="prose-copy">{feature.detail}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="mt-14 border-y border-border py-10">
        {[
          ["Engineering trade-off", project.challenge],
          ["What I learned", project.takeaway],
          ["What I’d test next", project.next],
        ].map(([heading, text]) => (
          <section key={heading} className="split-section py-5">
            <h2 className="text-2xl font-semibold">{heading}</h2>
            <p className="prose-copy">{text}</p>
          </section>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
        <p className="text-muted-foreground">{project.status} at{" "}
          <a className="font-mono text-primary underline" href={`${project.repository.url}/tree/${project.revision}`}>{project.revision.slice(0,7)}</a>.
          {project.status === "Source reviewed" && " Release status unconfirmed."}
        </p>
        <NextLink href="/projects">All projects</NextLink>
      </div>
    </PageShell>
  );
}
