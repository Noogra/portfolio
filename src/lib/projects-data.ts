export interface Project {
  id: string;
  number: string;
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "portfolio",
    number: "01",
    title: "Developer Portfolio",
    description:
      "This site. A high-end CS portfolio with an interactive terminal hero, AI Career Agent (RAG), and animated project showcase.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/Noogra/portfolio",
    demo: "https://yourportfolio.vercel.app",
  },
  {
    id: "project-two",
    number: "02",
    title: "Project Two",
    description:
      "Short description of what this project does, the problem it solves, and what makes it technically interesting.",
    tech: ["React", "Node.js", "PostgreSQL"],
    github: "https://github.com/Noogra/project-two",
    demo: "https://demo.example.com",
  },
  {
    id: "project-three",
    number: "03",
    title: "Project Three",
    description:
      "Short description of what this project does, the problem it solves, and what makes it technically interesting.",
    tech: ["Python", "FastAPI", "Docker"],
    github: "https://github.com/Noogra/project-three",
  },
  {
    id: "project-four",
    number: "04",
    title: "Project Four",
    description:
      "Short description of what this project does, the problem it solves, and what makes it technically interesting.",
    tech: ["TypeScript", "React", "MongoDB"],
    github: "https://github.com/Noogra/project-four",
    demo: "https://demo.example.com",
  },
];

// ─── Tag colour map ────────────────────────────────────────────
export const TAG_COLORS: Record<string, string> = {
  "Next.js":      "text-slate-300   border-slate-300/20  bg-slate-300/5",
  "TypeScript":   "text-blue-400    border-blue-400/20   bg-blue-400/5",
  "React":        "text-cyan-400    border-cyan-400/20   bg-cyan-400/5",
  "Tailwind CSS": "text-sky-400     border-sky-400/20    bg-sky-400/5",
  "Framer Motion":"text-purple-400  border-purple-400/20 bg-purple-400/5",
  "Python":       "text-yellow-400  border-yellow-400/20 bg-yellow-400/5",
  "FastAPI":      "text-emerald-400 border-emerald-400/20 bg-emerald-400/5",
  "Node.js":      "text-green-400   border-green-400/20  bg-green-400/5",
  "PostgreSQL":   "text-indigo-400  border-indigo-400/20 bg-indigo-400/5",
  "MongoDB":      "text-green-500   border-green-500/20  bg-green-500/5",
  "Docker":       "text-blue-300    border-blue-300/20   bg-blue-300/5",
};

export const TAG_DEFAULT =
  "text-(--text-dim) border-(--border-subtle) bg-(--bg-elevated)";
