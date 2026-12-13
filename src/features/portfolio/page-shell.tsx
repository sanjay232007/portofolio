import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/container";
import { profile } from "./content";

export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: { type: "website", title: `${title} | ${profile.fullName}`, description, siteName: profile.fullName },
  };
}

export function NextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="action text-primary" href={href}>{children} <ArrowRight size={17} aria-hidden /></Link>;
}

export function PageShell({ title, label, intro, children }: {
  title: string;
  label: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <main id="main" className="flex-1">
      <Container className="page-section">
        <div className="page-intro">
          <p className="eyebrow">{label}</p>
          <h1>{title.replace(/\.$/, "")}<span>.</span></h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">{intro}</p>
        </div>
        {children}
      </Container>
    </main>
  );
}
