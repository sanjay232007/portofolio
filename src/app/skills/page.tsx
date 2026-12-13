import { PageShell, pageMetadata } from "@/features/portfolio/page-shell";
import { SkillList } from "@/features/portfolio/profile-sections";
import { fundamentals, skills, study } from "@/features/portfolio/skills";

export const metadata = pageMetadata("Skills", "Explore Sanjay’s project experience, computer science coursework and current learning in software development and AI.");

export default function SkillsPage() {
  return (
    <PageShell title="Technical skills" label="Tools & foundations" intro="Follow a linked technology to see how I used it in a project. The other entries reflect coursework and personal practice.">
      <h2 className="section-title mb-8">Projects & practice</h2>
      <SkillList groups={skills} />
      <section className="my-16">
        <h2 className="section-title mb-7">Computer science coursework</h2>
        {Object.entries(fundamentals).map(([topic, detail]) => (
          <details key={topic} className="border-b border-border py-4">
            <summary className="cursor-pointer text-lg font-medium hover:text-primary">{topic}</summary>
            <p className="prose-copy mt-3 max-w-3xl">{detail}</p>
          </details>
        ))}
      </section>
      <h2 className="section-title mb-8">Learning path</h2>
      <SkillList groups={study} />
    </PageShell>
  );
}
