import { MapPin } from "lucide-react";
import { PageShell, pageMetadata } from "@/features/portfolio/page-shell";
import { ContactLinks } from "@/features/portfolio/profile-sections";
import { profile } from "@/features/portfolio/content";

export const metadata = pageMetadata("Contact", "Reach Sanjay S. by email or browse his software projects on GitHub.");

export default function ContactPage() {
  return (
    <PageShell title="Get in touch" label="Contact" intro="Have a question about a project or an opportunity to discuss? Email me or explore my code on GitHub.">
      <div className="split-section border-t border-border pt-12">
        <div>
          <h2 className="section-title">{profile.fullName}</h2>
          <p className="prose-copy mt-3">{profile.identity}</p>
          <p className="mt-5 flex items-center gap-2"><MapPin aria-hidden size={17} className="text-primary" />{profile.location}</p>
        </div>
        <ContactLinks />
      </div>
    </PageShell>
  );
}
