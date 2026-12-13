export type Verification = "verified" | "owner-reported" | "requires-verification";
export type Publication = "draft" | "published";
export type SocialLink = { label: string; url: string; verification: Verification };

export interface Education {
  degree: string;
  college: string;
  year: string;
  asOf: string;
}

export interface Profile {
  name: string;
  fullName: string;
  identity: string;
  introduction: string;
  about: string;
  learning: string;
  location: string;
  email: string;
  github: SocialLink;
  education: Education;
}

export interface Skill {
  name: string;
  status: "project" | "explored" | "academic" | "learning" | "planned";
}
export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export type ProjectLink = { url: string; verification: Verification };
export type ProjectFeature = { title: string; detail: string; verification: Verification };

export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  tools: string[];
  illustration: "movie" | "gesture";
  status: "Source reviewed" | "In progress" | "Released";
  publication: Publication;
  repository: ProjectLink;
  revision: string;
  demo?: ProjectLink;
  screenshot?: { src: string; alt: string };
  problem: string;
  goal: string;
  workflow: string[];
  features: ProjectFeature[];
  challenge: string;
  takeaway: string;
  next: string;
}

export interface Certification {
  id: string;
  title: string | null;
  issuer: string;
  issueDate?: string;
  credentialId?: string;
  verificationUrl?: string;
  image?: string;
  verification: Verification;
  relatedSkills: string[];
  publication: Publication;
}

export interface LearningMilestone {
  title: string;
  status: "Learning" | "In progress" | "Planned";
  detail: string;
}
