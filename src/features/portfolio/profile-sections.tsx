import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { CopyEmail } from "@/components/interactive/copy-email";
import type { SkillCategory } from "@/types/portfolio";
import { profile } from "./content";
import { projects } from "./project-data";
import { NextLink } from "./page-shell";

export function SkillList({ groups }: { groups: SkillCategory[] }) {
  return (
    <dl className="divide-y divide-border">
      {groups.map(({ title, skills }) => (
        <div key={title} className="grid gap-4 py-6 sm:grid-cols-[14rem_1fr]">
          <dt className="font-semibold">{title}</dt>
          <dd className="flex flex-wrap gap-x-5 gap-y-3 text-muted-foreground">
            {skills.map(({ name, status }) => {
              const project = projects.find(item => item.tools.includes(name));
              return project ? (
                <Link className="text-primary underline underline-offset-4 hover:text-foreground" key={name} href={`/projects/${project.slug}`}>
                  {name}<span className="sr-only"> in {project.title}</span>
                </Link>
              ) : (
                <span key={name}>{name}{status === "academic" && " (coursework)"}{status === "project" && " (project)"}</span>
              );
            })}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="page-section split-section border-t border-border">
      <SectionHeading className="section-title">Skills</SectionHeading>
      <div>
        {projects.map(project => (
          <div key={project.slug} className="mb-6">
            <h3 className="text-lg font-semibold">{project.title}</h3>
            <p className="prose-copy mt-1">{project.tools.join(" · ")}</p>
          </div>
        ))}
        <NextLink href="/skills">Skills and coursework</NextLink>
      </div>
    </section>
  );
}

export function EducationBlock() {
  const education = profile.education;
  return (
    <div className="mt-7 flex gap-4">
      <GraduationCap className="shrink-0 text-primary" aria-hidden />
      <div>
        <p className="font-semibold">{education.degree}</p>
        <p className="mt-2 text-muted-foreground">{education.college}</p>
        <p className="mt-2 text-sm text-muted-foreground">{education.year} as of {education.asOf}</p>
      </div>
    </div>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="page-section split-section border-t border-border">
      <SectionHeading className="section-title">About me</SectionHeading>
      <div>
        <p className="text-xl leading-relaxed">{profile.about}</p>
        <EducationBlock />
        <div className="mt-5"><NextLink href="/about">More about me</NextLink></div>
      </div>
    </section>
  );
}

export function ContactLinks() {
  return (
    <div className="min-w-0 space-y-4">
      <a className="block break-all text-xl text-primary hover:underline sm:text-2xl" href={`mailto:${profile.email}`}>{profile.email}</a>
      <CopyEmail email={profile.email} />
      <a className="action" href={profile.github.url}>{profile.github.label} <ArrowUpRight aria-hidden size={17} /></a>
    </div>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="page-section split-section border-t border-border">
      <div>
        <SectionHeading className="section-title mb-4">Contact</SectionHeading>
        <NextLink href="/contact">Contact details</NextLink>
      </div>
      <ContactLinks />
    </section>
  );
}
