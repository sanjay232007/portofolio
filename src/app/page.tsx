import { Container } from "@/components/container";
import { HeroSection, TechnicalDomains } from "@/features/portfolio/intro";
import { FeaturedProjects } from "@/features/portfolio/projects";
import { AboutSection, ContactSection, SkillsSection } from "@/features/portfolio/profile-sections";
import { pageMetadata } from "@/features/portfolio/page-shell";
import { profile } from "@/features/portfolio/content";
import { Reveal } from "@/components/interactive/field";

export const metadata = {
  ...pageMetadata("Developer Portfolio", profile.introduction),
  title: { absolute: `${profile.fullName} | Developer Portfolio` },
};

export default function Home() {
  return (
    <main id="main">
      <HeroSection />
      <Reveal><TechnicalDomains /></Reveal>
      <Container>
        <FeaturedProjects />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </Container>
    </main>
  );
}
