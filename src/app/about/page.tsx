import { journey, profile } from "@/features/portfolio/content";
import { PageShell, NextLink, pageMetadata } from "@/features/portfolio/page-shell";
import { EducationBlock } from "@/features/portfolio/profile-sections";

export const metadata = pageMetadata("About", `${profile.fullName}, ${profile.identity} at ${profile.education.college}. Explore my interests, education and engineering approach.`);

export default function AboutPage() {
  return (
    <PageShell title={profile.fullName} label="About me" intro={profile.about}>
      <section className="split-section border-y border-border py-12">
        <div>
          <h2 className="section-title">Education</h2>
          <EducationBlock />
        </div>
        <div className="space-y-5">
          <h2 className="section-title">How I work</h2>
          <p className="prose-copy">I start with a question I can test. For example, how can a cursor follow a fingertip without reacting to every small tremor? That problem brings together my interests in software design, computer vision and human interaction.</p>
          <p className="prose-copy">I break a project into pieces I can explain and test. When AI helps me write code, I trace the data through it, check the behavior and record the decisions I’ll need to understand later.</p>
          <p className="prose-copy">I’m based in {profile.location}. I speak Tamil and enjoy learning Japanese.</p>
        </div>
      </section>
      <section className="py-14">
        <h2 className="section-title">Learning through projects</h2>
        <div className="mt-9 grid gap-9 md:grid-cols-3">
          {journey.map(item => (
            <div key={item.title} className="border-l border-primary/50 pl-5">
              <p className="font-mono text-sm text-primary">{item.status}</p>
              <h3 className="my-3 text-xl font-semibold">{item.title}</h3>
              <p className="prose-copy">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="flex flex-wrap gap-8">
        <NextLink href="/projects">Explore my projects</NextLink>
        <NextLink href="/contact">Contact me</NextLink>
      </div>
    </PageShell>
  );
}
