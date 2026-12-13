import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/container";
import { profile } from "@/features/portfolio/content";
import { links } from "./links";
import { Navigation } from "./navigation";

function Wordmark() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 text-2xl font-bold tracking-tight">
      <svg aria-hidden width="34" height="36" viewBox="0 0 34 36">
        <path fill="var(--brand-bright)" d="M10 1h23l-6 7H12l-4 5 14 0 7 7H7L0 13Z" />
        <path fill="var(--brand)" d="M24 35H1l6-7h15l4-5H12l-7-7h22l7 7Z" />
      </svg>
      {profile.name}
    </Link>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur-md">
      <a className="sr-only focus:not-sr-only focus:absolute focus:bg-background focus:p-4" href="#main">Skip to content</a>
      <Container className="flex h-18 items-center justify-between md:h-20">
        <Wordmark />
        <Navigation />
      </Container>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <Container className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <Wordmark />
          <p className="mt-2 text-sm text-muted-foreground">{profile.identity}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 text-sm text-muted-foreground">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} className="py-3 hover:text-primary">{label}</Link>
          ))}
          <Link href="/certifications" className="py-3 hover:text-primary">Certifications</Link>
          <a className="action" href={profile.github.url}>{profile.github.label}<ArrowUpRight size={15} aria-hidden /></a>
        </nav>
        <Link href="#main" aria-label="Back to top" className="grid size-11 place-items-center rounded-full border border-border hover:text-primary">
          <ArrowUp aria-hidden size={18} />
        </Link>
      </Container>
    </footer>
  );
}
