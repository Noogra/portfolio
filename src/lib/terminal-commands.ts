import { PROFILE, SKILL_CATEGORIES, PROJECTS } from "./profile";

export type LineKind = "boot" | "prompt" | "output" | "error" | "highlight" | "ai" | "system";

export interface OutputLine {
  kind: Exclude<LineKind, "prompt">;
  text: string;
}

export interface TerminalCommand {
  description: string;
  execute: () => OutputLine[];
}

// ─── Helpers ───────────────────────────────────────────────────
const out = (text: string): OutputLine => ({ kind: "output",    text });
const hi  = (text: string): OutputLine => ({ kind: "highlight", text });
const gap = ():             OutputLine => out("");

// ─── Commands ──────────────────────────────────────────────────
export const COMMANDS: Record<string, TerminalCommand> = {
  help: {
    description: "List available commands",
    execute: () => [
      hi("Available commands:"),
      gap(),
      out("  help              → show this message"),
      out("  whoami            → one-liner intro"),
      out("  about             → full bio"),
      out("  skills            → tech stack"),
      out("  projects          → featured projects"),
      out("  show <project>    → project details  (e.g. show syncsession)"),
      out("  contact           → get in touch"),
      out("  ask-ai            → enter AI conversation mode"),
      out("  clear             → clear the terminal"),
      gap(),
      out("Tip: use ↑ / ↓ to navigate command history."),
    ],
  },

  whoami: {
    description: "One-liner intro",
    execute: () => [
      hi(PROFILE.title),
      out(PROFILE.tagline),
    ],
  },

  about: {
    description: "Full bio",
    execute: () => [
      hi("About me"),
      gap(),
      ...PROFILE.bio.map((line) => out(line === "" ? "" : `  ${line}`)),
    ],
  },

  skills: {
    description: "Tech stack",
    execute: () => {
      const maxLen = Math.max(...SKILL_CATEGORIES.map((c) => c.label.length));
      return [
        hi("Tech Stack"),
        gap(),
        ...SKILL_CATEGORIES.map((cat) =>
          out(`  ${cat.label.padEnd(maxLen + 2)}→  ${cat.skills.join(", ")}`)
        ),
      ];
    },
  },

  projects: {
    description: "Featured projects",
    execute: () => [
      hi("Featured Projects"),
      gap(),
      ...PROJECTS.flatMap((p) => [
        out(`  [ ${p.number} ]  ${p.title}`),
        out(`          ${p.tech.join(" · ")}`),
        gap(),
      ]),
      out("  → Scroll down to the Projects section for live demos."),
    ],
  },

  contact: {
    description: "Contact info",
    execute: () => [
      hi("Get in touch"),
      gap(),
      out(`  Email     →  ${PROFILE.contact.email}`),
      out(`  GitHub    →  ${PROFILE.contact.github.label}`),
      out(`  LinkedIn  →  ${PROFILE.contact.linkedin.label}`),
      gap(),
      out("  → Or scroll to the Contact section below."),
    ],
  },
};

// ─── Show project detail ────────────────────────────────────────
export function showProject(id: string): OutputLine[] | null {
  const p = PROJECTS.find((proj) => proj.id === id.toLowerCase());
  if (!p) return null;
  return [
    hi(`[ ${p.number} ]  ${p.title}`),
    gap(),
    out(`  ${p.description}`),
    gap(),
    out(`  Tech    →  ${p.tech.join(" · ")}`),
    ...(p.github ? [out(`  GitHub  →  ${p.github}`)] : [out("  GitHub  →  (coming soon)")]),
    ...(p.demo   ? [out(`  Demo    →  ${p.demo}`)]   : [out("  Demo    →  (coming soon)")]),
  ];
}

// ─── Boot sequence lines ────────────────────────────────────────
export const BOOT_SEQUENCE: string[] = [
  "Initializing portfolio v1.0.0...",
  "Loading modules..............  done.",
  "Welcome. Type 'help' to get started.",
];

export const PROMPT    = "visitor@portfolio:~$";
export const AI_PROMPT = "ai@portfolio:~$";
