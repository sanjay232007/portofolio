import { Field } from "@/components/interactive/field";
import { ArrowRight, ArrowUpRight, UserRound } from "lucide-react";
import Link from "next/link";
import { DomainDiagram } from "./diagrams";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { domains, profile } from "./content";
import { Orbit } from "./orbit";

export function HeroSection() {
  return (
    <section id="home" className="hero">
      <Container className="relative grid items-center md:grid-cols-2">
        <div className="hero-copy">
          <p className="eyebrow">Hello, I’m</p>
          <h1>{profile.name}<span className="text-brand-bright">.</span></h1>
          <p className="hero-intro">{profile.introduction}</p>
          <div className="mt-8 flex flex-wrap gap-3 sm:mt-10 sm:gap-4">
            <Link href="/projects" className="hero-link primary-link">Explore My Work <ArrowRight size={18} aria-hidden /></Link>
            <Link href="/about" className="hero-link about-link"><UserRound size={17} aria-hidden /> About Me</Link>
          </div>
          <a href={profile.github.url} className="action mt-5 text-muted-foreground">
            {profile.github.label} <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
        <Field className="orbit-field"><Orbit /></Field>
      </Container>
    </section>
  );
}

export function TechnicalDomains() {
  return (
    <section aria-labelledby="domains" className="border-y border-border bg-secondary/50 py-12 md:py-16">
      <Container>
        <SectionHeading id="domains" className="section-title">Technical domains</SectionHeading>
        <div className="mt-9 grid gap-7 md:grid-cols-3 md:gap-0">
          {domains.map(({ title, text, kind }) => (
            <Field key={title} className="domain spotlight">
              <DomainDiagram kind={kind} />
              <h3 className="mt-4 text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
            </Field>
          ))}
        </div>
      </Container>
    </section>
  );
}
