// ─────────────────────────────────────────────────────────────
//  SINGLE SOURCE OF TRUTH
//  All personal data lives here. Edit this file to update the
//  terminal commands, skills grid, project cards, and contact
//  section simultaneously.
// ─────────────────────────────────────────────────────────────

// ─── Types ────────────────────────────────────────────────────
export interface Project {
  id: string;
  number: string;
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  /** Tailwind text-color class applied to the category label */
  accent: string;
  skills: string[];
}

// ─── Personal Info ────────────────────────────────────────────
export const PROFILE = {
  name: "Nir Beja",
  title: "Full-Stack Developer · Builder",
  tagline: "Turning complex problems into elegant, working software.",
  bio: [
    "Hey — I'm Nir, a full-stack developer with a",
    "passion for building products, AI systems, and clean UI.",
    "",
    "I enjoy the full journey: from architecting a system to",
    "polishing the last pixel of the interface.",
    "",
    "Currently open to junior developer and collaboration opportunities.",
  ],
  contact: {
    email: "bejanir@gmail.com",
    github: {
      url:   "https://github.com/Noogra",
      label: "github.com/Noogra",
    },
    linkedin: {
      url:   "https://www.linkedin.com/in/nir-beja-03732b2a6/",
      label: "linkedin.com/in/nir-beja",
    },
  },
} as const;

// ─── Skills ───────────────────────────────────────────────────
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id:     "languages",
    label:  "Languages",
    accent: "text-cyan-400",
    skills: ["TypeScript", "JavaScript", "Java", "C", "C++"],
  },
  {
    id:     "frontend",
    label:  "Frontend",
    accent: "text-blue-400",
    skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "HTML / CSS"],
  },
  {
    id:     "backend",
    label:  "Backend",
    accent: "text-emerald-400",
    skills: ["Node.js", "REST", "tRPC", "Socket.io", "Prisma", "Google APIs"],
  },
  {
    id:     "databases",
    label:  "Databases",
    accent: "text-violet-400",
    skills: ["MongoDB", "MySQL", "SQLite", "Supabase"],
  },
  {
    id:     "devops",
    label:  "DevOps & Tools",
    accent: "text-amber-400",
    skills: ["Git", "GitHub Actions", "Vercel", "Linux", "Unity", "Android Studio", "Cloudinary"],
  },
  {
    id:     "ai",
    label:  "AI / ML",
    accent: "text-pink-400",
    skills: ["OpenAI API", "Anthropic API", "Claude Code"],
  },
];

// ─── Projects ─────────────────────────────────────────────────
export const PROJECTS: Project[] = [
  {
    id:          "portfolio",
    number:      "01",
    title:       "Developer Portfolio",
    description: "This site. A high-end CS portfolio with an interactive terminal hero and animated project showcase.",
    tech:        ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github:      "https://github.com/Noogra/portfolio",
    demo:        "https://portfolio-seven-beryl-20.vercel.app/",
  },
  {
    id:          "phonestop",
    number:      "02",
    title:       "Tech Store E-commerce & Business Management System",
    description: "A full-stack e-commerce solution tailored for a physical cellular store. Features a dynamic storefront, a secure Admin Dashboard, automated inventory management with low-stock alerts, and an AI-driven financial module that processes invoices and tracks supplier debts using LLMs.",
    tech:        ["React", "Node.js", "Tailwind CSS", "Supabase", "Anthropic API"],
    demo:        "https://ecommerce-tech-store-ecru.vercel.app/",
  },
  {
    id:          "syncsession",
    number:      "03",
    title:       "SyncSession",
    description: "A real-time rehearsal platform for musicians, built on WebSocket synchronization via Socket.io. Admins create live sessions and control song selection while all connected players are instantly locked in sync — each seeing lyrics and chords adapted to their chosen instrument.",
    tech:        ["React", "Node.js", "MongoDB", "Socket.io"],
    github:      "https://github.com/Noogra/jamoveo",
    demo:        "https://jamoveo-eight.vercel.app/",
  },
  {
    id:          "booking",
    number:      "04",
    title:       "Appointment Scheduling & Business Management Website",
    description: "A live booking website and admin dashboard for a beauty business. Clients book online through a step-by-step flow with real-time availability. The owner approves appointments, manages services and clients, and tracks payments and monthly revenue, with approved bookings synced to Google Calendar.",
    tech:        ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Google APIs"],
    demo:        "https://liorbcosmetics.com/",
  },
  {
    id:          "weddix",
    number:      "05",
    title:       "Weddix",
    description: "A private photo-sharing app for weddings. Guests scan a QR code, enter their name, and share photos in a real-time gallery with likes and comments — no app download or account needed. Works offline by queuing uploads until the connection returns, with an admin dashboard for managing events and exporting photos to Google Drive.",
    tech:        ["Next.js", "TypeScript", "Tailwind CSS", "tRPC", "Supabase", "Google APIs"],
    github:      "https://github.com/Noogra/event-moments",
    demo:        "https://weddix.vercel.app/",
  },
  {
    id:          "assistant",
    number:      "06",
    title:       "WhatsApp Personal Assistant",
    description: "An AI agent that runs daily life from a WhatsApp chat, in Hebrew. Understands text, voice notes, and photos to manage calendar, reminders, tasks, email, and expenses — including reading receipts — and proactively sends morning digests and budget alerts.",
    tech:        ["TypeScript", "Node.js", "Anthropic API", "Google APIs"],
    github:      "https://github.com/Noogra/personal-assistant-agent",
  },
];

// ─── Tag colour map ────────────────────────────────────────────
export const TAG_COLORS: Record<string, string> = {
  "Next.js":      "text-slate-300   border-slate-300/20  bg-slate-300/5",
  "TypeScript":   "text-blue-400    border-blue-400/20   bg-blue-400/5",
  "JavaScript":   "text-yellow-300  border-yellow-300/20 bg-yellow-300/5",
  "React":        "text-cyan-400    border-cyan-400/20   bg-cyan-400/5",
  "Tailwind CSS": "text-sky-400     border-sky-400/20    bg-sky-400/5",
  "Framer Motion":"text-purple-400  border-purple-400/20 bg-purple-400/5",
  "Python":       "text-yellow-400  border-yellow-400/20 bg-yellow-400/5",
  "FastAPI":      "text-emerald-400 border-emerald-400/20 bg-emerald-400/5",
  "Node.js":      "text-green-400   border-green-400/20  bg-green-400/5",
  "PostgreSQL":   "text-indigo-400  border-indigo-400/20 bg-indigo-400/5",
  "MongoDB":      "text-green-500   border-green-500/20  bg-green-500/5",
  "Docker":       "text-blue-300    border-blue-300/20   bg-blue-300/5",
  "SQLite":       "text-orange-400  border-orange-400/20 bg-orange-400/5",
  "Anthropic API":"text-violet-400  border-violet-400/20 bg-violet-400/5",
  "Socket.io":    "text-teal-400    border-teal-400/20   bg-teal-400/5",
  "Supabase":     "text-emerald-400 border-emerald-400/20 bg-emerald-400/5",
  "Prisma":       "text-indigo-300  border-indigo-300/20 bg-indigo-300/5",
  "Cloudinary":   "text-sky-300     border-sky-300/20    bg-sky-300/5",
  "tRPC":         "text-blue-300    border-blue-300/20   bg-blue-300/5",
  "Google APIs":  "text-amber-300   border-amber-300/20  bg-amber-300/5",
  "OpenAI API":   "text-emerald-300 border-emerald-300/20 bg-emerald-300/5",
};

export const TAG_DEFAULT =
  "text-(--text-dim) border-(--border-subtle) bg-(--bg-elevated)";
