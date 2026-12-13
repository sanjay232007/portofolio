import type { Certification } from "@/types/portfolio";

function reported(id: string, title: string | null, issuer: string): Certification {
  return { id, title, issuer, publication: "draft", verification: "owner-reported", relatedSkills: [] };
}

const records = [
  ...["Python Developer", "Python Intermediate", "HTML", "CSS", "Data Literacy with AI",
    "Ethical AI Foundation", "AI Powered A/B Testing", "Write with AI"].map(title =>
    reported(title.toLowerCase().replace(/[^a-z0-9]+/g, "-"), title, "SoloLearn")),
  reported("digital-skills", "Digital Skills", "Naan Mudhalvan"),
  reported("hp-life", null, "HP LIFE"),
];

export const certifications = records.filter(record => record.publication === "published" && record.title);
