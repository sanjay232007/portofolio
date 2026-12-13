import Image from "next/image";
import { certifications } from "@/features/portfolio/certifications";
import { PageShell, NextLink, pageMetadata } from "@/features/portfolio/page-shell";

export const metadata = pageMetadata("Certifications", "Public certificates and related learning records for Sanjay S.");

export default function CertificationsPage() {
  return (
    <PageShell title="Certifications" label="Learning records" intro={certifications.length ? "Selected credentials and related skills." : "I haven’t published any certificates yet. My skills page covers current coursework and practical projects."}>
      {certifications.map(record => (
        <article key={record.id} className="mb-8 space-y-3">
          <h2 className="section-title">{record.title}</h2>
          <p>{record.issuer}</p>
          <p>{record.relatedSkills.join(" · ")}</p>
          {record.image && <Image src={record.image} alt={`${record.title} certificate`} width={800} height={600} />}
          {record.verification === "verified" && <>
            {record.issueDate && <p>Issued {record.issueDate}</p>}
            {record.verificationUrl && <a className="action text-primary" href={record.verificationUrl}>Verify credential ↗</a>}
          </>}
        </article>
      ))}
      <NextLink href="/skills">Explore skills</NextLink>
    </PageShell>
  );
}
