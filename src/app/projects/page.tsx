import { PageShell, pageMetadata } from "@/features/portfolio/page-shell";
import { ProjectGrid } from "@/features/portfolio/projects";

const summary = "Two ways to turn an input into an action, from searching a movie catalog to moving a cursor with a fingertip.";
export const metadata = pageMetadata("Projects", summary);

export default function ProjectsPage() {
  return (
    <PageShell title="Projects" label="Selected work" intro={summary}>
      <ProjectGrid />
    </PageShell>
  );
}
