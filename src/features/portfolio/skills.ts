import type { Skill, SkillCategory } from "@/types/portfolio";
import { projects } from "./project-data";

const projectTools = new Set(projects.flatMap(project => project.tools));

function group(title: string, names: string[], status: Skill["status"] = "explored"): SkillCategory {
  return {
    title,
    skills: names.map(name => ({ name, status: projectTools.has(name) ? "project" : status })),
  };
}

export const skills = [
  group("Programming", ["C", "C++", "Java", "Python", "JavaScript", "SQL"]),
  group("Frontend", ["HTML", "CSS", "JavaScript", "React", "Vite"]),
  group("Backend", ["Node.js", "Express.js", "REST APIs", "JSON", "JWT authentication", "Flask fundamentals"]),
  group("Databases & services", ["MySQL", "MongoDB fundamentals", "Oracle SQL", "Appwrite", "TMDB API"]),
  group("AI & data", ["Python", "NumPy", "Pandas", "Matplotlib", "Seaborn", "scikit-learn"], "academic"),
  group("Computer vision & automation", ["OpenCV", "MediaPipe", "PyAutoGUI", "Hand landmark tracking", "Gesture recognition", "Coordinate mapping", "Cursor automation", "Exponential moving average smoothing", "Gesture debouncing"], "project"),
  group("Developer tools", ["Git", "GitHub", "VS Code", "WebStorm", "Postman", "MySQL Workbench", "Jupyter Notebook", "npm", "Vercel"]),
  group("UI & UX", ["Design thinking", "User research", "Wireframing", "Prototyping", "Responsive design", "Style guides", "Information architecture", "Usability testing fundamentals"]),
];

export const study = [
  group("Currently learning", ["TypeScript", "Next.js", "Tailwind CSS", "Component-based design systems", "Backend engineering", "Machine learning"], "learning"),
  group("Planned", ["FastAPI", "PostgreSQL", "Supabase", "pgvector", "Large language models", "Retrieval-augmented generation", "Embeddings", "Vector databases", "Automated testing", "CI/CD", "System design"], "planned"),
];

export const fundamentals = {
  "Data structures & algorithms": "Arrays, searching, sorting, hashing, two pointers, sliding windows, prefix sums, BFS and DFS graph traversal, shortest paths and minimum spanning trees.",
  "Database management": "Relational databases, SQL queries, relationships, data modeling and normalization.",
  "Operating systems": "Process scheduling, memory management, page replacement, disk scheduling and interprocess communication.",
  "Computer networks": "The OSI model, TCP/IP, sockets, HTTP, DNS, routing and network protocols.",
  "Distributed computing": "Message passing, logical clocks, synchronization, mutual exclusion, consensus, checkpointing, recovery and cloud computing.",
  "Compiler design": "Lexical analysis, parsing, intermediate code generation, optimization and runtime environments.",
  "Cryptography & cybersecurity": "Symmetric and asymmetric cryptography, hashing, digital signatures, authentication and network security.",
  "Artificial intelligence": "Search algorithms, classification, decision trees, support vector machines, random forests and ensemble learning.",
};
