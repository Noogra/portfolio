export interface SkillCategory {
  id: string;
  label: string;
  /** Tailwind text-color class applied to the category label */
  accent: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    accent: "text-cyan-400",
    skills: ["TypeScript", "Python", "Java", "C++", "Bash"],
  },
  {
    id: "frontend",
    label: "Frontend",
    accent: "text-blue-400",
    skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "HTML / CSS"],
  },
  {
    id: "backend",
    label: "Backend",
    accent: "text-emerald-400",
    skills: ["Node.js", "Express", "FastAPI", "REST", "GraphQL"],
  },
  {
    id: "databases",
    label: "Databases",
    accent: "text-violet-400",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "SQLite"],
  },
  {
    id: "devops",
    label: "DevOps & Tools",
    accent: "text-amber-400",
    skills: ["Git", "Docker", "GitHub Actions", "CI/CD", "Vercel", "Linux"],
  },
  {
    id: "ai",
    label: "AI / ML",
    accent: "text-pink-400",
    skills: ["PyTorch", "LangChain", "OpenAI API", "RAG", "Transformers"],
  },
];
