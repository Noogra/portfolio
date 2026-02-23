export type LineKind = "boot" | "prompt" | "output" | "error" | "highlight" | "ai" | "system";

export interface OutputLine {
  kind: Exclude<LineKind, "prompt">;
  text: string;
}

export interface TerminalCommand {
  description: string;
  execute: () => OutputLine[];
}

// ─── Helper ────────────────────────────────────────────────────
const out = (text: string): OutputLine => ({ kind: "output", text });
const hi  = (text: string): OutputLine => ({ kind: "highlight", text });
const err = (text: string): OutputLine => ({ kind: "error", text });
const gap = (): OutputLine => out("");

// ─── Commands ──────────────────────────────────────────────────
export const COMMANDS: Record<string, TerminalCommand> = {
  help: {
    description: "List available commands",
    execute: () => [
      hi("Available commands:"),
      gap(),
      out("  help       → show this message"),
      out("  whoami     → one-liner intro"),
      out("  about      → full bio"),
      out("  skills     → tech stack"),
      out("  projects   → featured projects"),
      out("  contact    → get in touch"),
      out("  ask-ai     → enter AI conversation mode"),
      out("  clear      → clear the terminal"),
      gap(),
      out("Tip: use ↑ / ↓ to navigate command history."),
    ],
  },

  whoami: {
    description: "One-liner intro",
    execute: () => [
      hi("CS student · Full-Stack Developer · Builder"),
      out("Turning complex problems into elegant, working software."),
    ],
  },

  about: {
    description: "Full bio",
    execute: () => [
      hi("About me"),
      gap(),
      out("  Hey — I'm Nir, a computer science student with a"),
      out("  passion for full-stack development, AI systems, and clean UI."),
      gap(),
      out("  I enjoy the full journey: from architecting a system to"),
      out("  polishing the last pixel of the interface."),
      gap(),
      out("  Currently seeking internship / junior dev opportunities."),
    ],
  },

  skills: {
    description: "Tech stack",
    execute: () => [
      hi("Tech Stack"),
      gap(),
      out("  Languages   →  TypeScript, Python, Java, C++"),
      out("  Frontend    →  React, Next.js, Tailwind CSS"),
      out("  Backend     →  Node.js, Express, FastAPI"),
      out("  Databases   →  PostgreSQL, MongoDB, Redis"),
      out("  DevOps      →  Docker, Git, CI/CD, Vercel"),
      out("  AI / ML     →  PyTorch, LangChain, OpenAI API"),
    ],
  },

  projects: {
    description: "Featured projects",
    execute: () => [
      hi("Featured Projects"),
      gap(),
      out("  [ 01 ]  This Portfolio"),
      out("          Next.js 15 · Tailwind · AI Career Agent (RAG)"),
      gap(),
      out("  [ 02 ]  Project Name"),
      out("          Short description — tech stack"),
      gap(),
      out("  [ 03 ]  Project Name"),
      out("          Short description — tech stack"),
      gap(),
      out("  → Scroll down to the Projects section for live demos."),
    ],
  },

  contact: {
    description: "Contact info",
    execute: () => [
      hi("Get in touch"),
      gap(),
      out("  Email     →  your.email@example.com"),
      out("  GitHub    →  github.com/Noogra"),
      out("  LinkedIn  →  linkedin.com/in/nir-beja"),
      gap(),
      out("  → Or scroll to the Contact section below."),
    ],
  },
};

// ─── Boot sequence lines ────────────────────────────────────────
export const BOOT_SEQUENCE: string[] = [
  "Initializing portfolio v1.0.0...",
  "Loading modules..............  done.",
  "Welcome. Type 'help' to get started.",
];

export const PROMPT    = "visitor@portfolio:~$";
export const AI_PROMPT = "ai@portfolio:~$";
