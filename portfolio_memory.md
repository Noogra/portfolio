# Portfolio Project Memory

## Project Goal
High-end CS student portfolio — a premium, futuristic dark-mode site that showcases skills, projects, and career readiness to top-tier employers.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Hosting**: Vercel (prepared)

## Key Features Planned
1. **Interactive Terminal Hero** — A fake terminal on the landing page where visitors can type commands to learn about the developer.
2. **AI Career Agent (RAG)** — A chat interface powered by a retrieval-augmented generation pipeline that answers questions about the developer's experience, projects, and skills.
3. **Project Showcase** — A rich, filterable grid of projects with live demos, tech tags, and GitHub links.
4. Additional: Skills section, Timeline/Experience section, Contact form.

## Style Guide
- **Theme**: Premium Dark Mode — near-black backgrounds, high-contrast neon/cyan/purple accents.
- **Aesthetic**: Futuristic tech — subtle grid/noise textures, glassmorphism cards, smooth animations.
- **Fonts**: Geist Sans (body) + Geist Mono (code/accents) — both via `next/font/google`.

## Project Structure
```
src/
  app/          # App Router pages and layouts
  components/   # Reusable UI components
  lib/          # Utilities, helpers, data
  styles/       # Global styles
public/         # Static assets
```

## Build Plan (Step-by-Step)

| Step | Task | Status |
|------|------|--------|
| 1 | Project initialization (Next.js + Tailwind + TS) | ✅ Done |
| 2 | Global layout, fonts, dark theme baseline | ✅ Done |
| 3 | Interactive Terminal Hero section | ✅ Done |
| 4 | Project Showcase section | ✅ Done |
| 5 | Skills / Tech Stack section | ✅ Done |
| 6 | ~~Experience / Timeline section~~ | ❌ Removed (student — focus on projects/skills) |
| 7 | ~~Separate AI Agent section~~ | ❌ Removed — AI integrated into Terminal (see below) |
| 6 | Terminal AI integration (ask-ai command + streaming) | ✅ Done |
| 7 | Contact section | ✅ Done |
| 8 | SEO, metadata, performance polish | ✅ Done |
| 9 | Vercel deployment & config | ⏳ Pending |

## Current State
**Step 2 — Global layout & dark theme complete.**
- `globals.css`: full design token system (CSS vars + Tailwind v4 `@theme inline`), grid texture, scrollbar, selection, focus ring.
- `layout.tsx`: real metadata, `<Navbar>` and `<Footer>` wired in.
- `src/components/layout/Navbar.tsx`: sticky, scroll-aware, glassmorphism on scroll, mono font, cyan accent.
- `src/components/layout/Footer.tsx`: minimal border-top footer.
- `page.tsx`: clean dark placeholder, boilerplate removed.
- `framer-motion` installed, ready for Step 3.
- All Tailwind classes use v4 CSS-var shorthand: `text-(--cyan)` syntax.
**Step 3 — Interactive Terminal Hero complete.**
- `src/lib/terminal-commands.ts`: pure command data — `COMMANDS` map, `BOOT_SEQUENCE`, `PROMPT`, typed `LineKind`.
- `src/components/sections/TerminalHero.tsx`: full client component.
  - framer-motion entrance (headline + terminal window staggered).
  - Staggered boot sequence (3 lines, 350ms apart) via async effect.
  - macOS window chrome (traffic lights, title bar).
  - Scrollable output area (h-72/h-80), auto-scrolls to bottom.
  - Prompt input: controlled, `caret-cyan-400`, ArrowUp/Down history, Enter to submit.
  - Commands: `help`, `whoami`, `about`, `skills`, `projects`, `contact`, `clear`.
  - Unknown command → `command not found` error line.
  - Gradient headline: `linear-gradient(→, --cyan, --purple)`.
- `page.tsx` now renders `<TerminalHero />` with section placeholders commented.
- Build passes, TypeScript clean.
- **Known non-issue**: Turbopack workspace root warning — will be fixed in Step 10 via `next.config.ts`.
**Step 4 — Project Showcase complete.**
- `src/lib/projects-data.ts`: `Project` type, 4 placeholder entries, `TAG_COLORS` map, `TAG_DEFAULT`.
- `src/components/ui/ProjectCard.tsx`: glassmorphism card — number badge, title (cyan on hover), description, tech pills (per-language colour), GitHub + Live Demo links with inline SVG icons, `whileInView` stagger animation.
- `src/components/sections/ProjectShowcase.tsx`: filter bar derived from all unique tags, active filter highlighted cyan, filtered card grid, all animations `whileInView` with `once: true`.
- `page.tsx` renders `<TerminalHero />` then `<ProjectShowcase />`.
- TypeScript clean.
**Step 5 — Skills / Tech Stack complete.**
- `src/lib/skills-data.ts`: `SkillCategory` type, 6 categories (Languages, Frontend, Backend, Databases, DevOps & Tools, AI/ML), each with a distinct Tailwind accent color.
- `src/components/sections/SkillsSection.tsx`: `CategoryCard` sub-component with inline SVG icon per category, skill pills, same glassmorphism + hover glow as ProjectCard, `whileInView` stagger. Section header uses `// skills` label pattern.
- `page.tsx` now renders Hero → Projects → Skills.
- TypeScript clean.
**Structural refactor — Terminal AI + section cleanup complete.**
- Experience/Timeline section removed from plan entirely (student portfolio, focus on projects/skills).
- Separate AI Agent section removed — AI is now embedded in the Terminal.
- `src/lib/terminal-commands.ts`: added `"ai"` and `"system"` to `LineKind`; added `AI_PROMPT`; `ask-ai` added to `help` output.
- `src/app/api/chat/route.ts`: POST route using `@anthropic-ai/sdk`, streams response as `text/plain` `ReadableStream`, model = `claude-haiku-4-5-20251001`, portfolio-aware system prompt.
- `TerminalHero.tsx`: `Mode = "command" | "ai"` state machine.
  - `ask-ai` command → enters AI mode, changes prompt to `ai@portfolio:~$` (violet), title bar updates.
  - All input in AI mode sent to `/api/chat` with conversation history (via `useRef`).
  - Streaming: `streamingText` state updated per-chunk; blinking `▋` cursor while streaming; on complete, committed to `lines` as `kind: "ai"`.
  - `exit` → graceful return to command mode; `clear` → wipe + return to command mode.
  - Input disabled while streaming.
  - AI lines rendered: `AI > ` violet prefix + `whitespace-pre-wrap` violet-300 text.
  - System messages rendered in amber.
- `.env.local` created with `ANTHROPIC_API_KEY` placeholder (gitignored).
- Page layout: TerminalHero → ProjectShowcase → SkillsSection (no Experience section).
**Step 7 — Contact section complete.**
- `resend` installed.
- `.env.local` updated with `RESEND_API_KEY` and `CONTACT_EMAIL` placeholders.
- `src/app/api/contact/route.ts`: POST handler — validates fields, sends email via Resend with `replyTo` set to the sender's email, reads `CONTACT_EMAIL` from env.
- `src/components/sections/ContactSection.tsx`: two-column layout (CTA + social links left, form right).
  - Form: Name, Email (2-col grid), Message (textarea), Submit button.
  - Status machine: `idle | loading | success | error` — button text + disabled state + feedback lines.
  - Input focus: cyan border + `--cyan-dim` box-shadow ring.
  - Submit hover: fills solid cyan, text inverts to dark.
  - Social links: Email, GitHub, LinkedIn — icon + label + value, cyan on hover.
  - All animations `whileInView` with `once: true`, slide-in from left/right on desktop.
- `page.tsx`: full page stack now complete — Hero → Projects → Skills → Contact.
- TypeScript clean.
**Step 8 — SEO, metadata, performance polish complete.**
- `layout.tsx`: full `Metadata` — title template (`%s | Nir Beja`), description, keywords, `authors`, `creator`, `openGraph` (website type, locale, url, siteName), `twitter` (summary_large_image card), `robots` (googleBot directives), `metadataBase`. Fonts now use `display: "swap"`.
- `src/app/robots.ts`: generates `/robots.txt` — allows all, links to sitemap.
- `src/app/sitemap.ts`: generates `/sitemap.xml` — single entry for homepage.
- `src/app/not-found.tsx`: styled 404 page matching dark theme, with `← back home` link.
- `next.config.ts`: kept empty/clean — Turbopack root warning is a local dev artefact only (stray `~/package-lock.json`), invisible on Vercel. No fix needed.
- Production build: 6 routes — `/`, `/_not-found`, `/api/chat` (ƒ), `/api/contact` (ƒ), `/robots.txt` (○), `/sitemap.xml` (○).
- **Update needed post-deploy**: replace `https://nir.dev` placeholder in `layout.tsx`, `robots.ts`, and `sitemap.ts` with the actual Vercel URL.
**Next: Step 9 — Vercel deployment & config.**

## Notes & Decisions
- Using `src/` directory layout for clean separation.
- App Router (not Pages Router) for modern conventions.
- `framer-motion` installed (Step 2).
- RAG agent will likely use Vercel AI SDK + an embedding model (Step 7).
