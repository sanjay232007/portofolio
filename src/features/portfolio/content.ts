import type { Profile, LearningMilestone } from "@/types/portfolio";

export const profile: Profile = {
  name: "Sanjay",
  fullName: "Sanjay S.",
  identity: "Computer Science and Engineering undergraduate",
  introduction: "I’m a Computer Science and Engineering undergraduate exploring software engineering, AI/ML and full-stack web development through practical projects.",
  about: "I learn by building applications. My projects explore how a search field connects to a movie catalog and how a hand gesture becomes a mouse click.",
  learning: "I’m studying TypeScript, Next.js and backend architecture alongside machine learning and AI applications.",
  location: "Tamil Nadu, India",
  email: "s.sanjay232007@gmail.com",
  github: { label: "GitHub", url: "https://github.com/sanjay232007/", verification: "verified" },
  education: {
    degree: "Bachelor of Engineering in Computer Science and Engineering",
    college: "Government College of Engineering, Tirunelveli",
    year: "Third year",
    asOf: "December 2026",
  },
};

export const journey: LearningMilestone[] = [
  { title: "Software architecture", status: "Learning", detail: profile.learning },
  { title: "This portfolio", status: "In progress", detail: "I’m using React, Next.js and TypeScript to build this site in sprints. I use AI assistance, review the generated code, document decisions and check each change in the browser." },
  { title: "System design", status: "Planned", detail: "My goal is to design reliable applications that can grow with their users. I want to study how services share data and recover from failures." },
];

export const domains = [
  {
    kind: "ai",
    title: "AI & Machine Learning",
    text: "I’m exploring how computer vision models interpret motion and recognize hand gestures.",
  },
  {
    kind: "web",
    title: "Full-Stack Development",
    text: "I’m interested in how React interfaces, server logic, and databases work together.",
  },
  {
    kind: "engineering",
    title: "Software Engineering",
    text: "I focus on breaking problems into smaller parts and writing code that’s easy to revisit.",
  },
];
