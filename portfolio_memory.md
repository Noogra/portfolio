# Portfolio Project Memory

## Project Goal
High-end developer portfolio — premium, futuristic dark-mode site showcasing skills, projects, and career readiness to top-tier employers. Nir is **not a student** — all copy reflects a working developer.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (`text-(--cyan)` CSS-var shorthand)
- **Animations**: Framer Motion
- **Fonts**: Geist Sans + Geist Mono via `next/font/google`
- **Email**: Resend
- **AI**: `@anthropic-ai/sdk` (claude-haiku-4-5-20251001)
- **Hosting**: Vercel — **https://portfolio-seven-beryl-20.vercel.app/**

## Style Guide
- **Theme**: Premium dark mode — near-black bg, neon cyan/purple accents.
- **Aesthetic**: Futuristic tech — glassmorphism cards, grid texture, smooth animations.

## Project Structure
```
src/
  app/
    api/chat/route.ts       # AI streaming endpoint (maxDuration: 30)
    api/contact/route.ts    # Contact form → Resend
    layout.tsx              # Root layout, metadata, Navbar, Footer
    page.tsx                # Hero → Projects → Skills → Contact
    not-found.tsx           # Styled 404
    robots.ts / sitemap.ts  # SEO auto-generated
  components/
    layout/Navbar.tsx       # Sticky, scroll-aware, glassmorphism + hamburger menu
    layout/Footer.tsx       # Minimal border-top
    sections/TerminalHero.tsx
    sections/ProjectShowcase.tsx
    sections/SkillsSection.tsx
    sections/ContactSection.tsx
    ui/ProjectCard.tsx
  lib/
    profile.ts              # ← SINGLE SOURCE OF TRUTH
    terminal-commands.ts    # Imports from profile.ts — fully dynamic
    skills-data.ts          # Re-exports from profile.ts
    projects-data.ts        # Re-exports from profile.ts
```

## Single Source of Truth
**`src/lib/profile.ts` is the only file to edit for content updates.**

- `PROFILE` — name, title, tagline, bio[], contact links (email, github, linkedin)
- `SKILL_CATEGORIES` — 6 categories, each with accent color + skills[]
- `PROJECTS` — project entries (`github?` and `demo?` are optional)
- `TAG_COLORS` / `TAG_DEFAULT` — tech pill color map

Terminal commands (`skills`, `projects`, `whoami`, `about`, `contact`) dynamically map over this data. `ContactSection.tsx` pulls all contact strings from `PROFILE`. Editing `profile.ts` updates the entire site simultaneously.

## Current Skills
| Category | Skills |
|---|---|
| Languages | TypeScript, JavaScript, Java, C, C++ |
| Frontend | React, Next.js, Tailwind CSS, HTML / CSS |
| Backend | Node.js, REST |
| Databases | MongoDB, MySQL |
| DevOps & Tools | Git, GitHub Actions, Vercel, Linux, Unity, Android Studio |
| AI / ML | OpenAI API, Anthropic API, Claude Code |

## Current Projects
| # | Title | Tech | GitHub | Demo |
|---|---|---|---|---|
| 01 | Developer Portfolio | Next.js, TypeScript, Tailwind CSS, Framer Motion | ✅ | ✅ |
| 02 | PhoneStop E-commerce & Business Management System | React, Node.js, Tailwind CSS, SQLite, Anthropic API, Recharts | pending | — |

## Terminal Features
- Boot sequence (3 lines, staggered 350ms)
- Commands: `help`, `whoami`, `about`, `skills`, `projects`, `contact`, `clear`, `ask-ai`
- Arrow Up/Down history navigation
- `ask-ai` → enters AI mode (`ai@portfolio:~$` violet prompt), full streaming with `▋` cursor
- `exit` / `clear` → return to command mode
- Section `id="about"` on TerminalHero — navbar "About" anchor works

## Mobile Responsiveness (done)
- `body { overflow-x: hidden }` — no horizontal scroll
- Navbar: hamburger menu on mobile (`md:hidden`), animated 3-line → X, slide-down drawer
- Cards: `hover:-translate-y-1` removed; replaced with Framer Motion `whileHover={{ y: -4 }}` to prevent CSS/FM transform conflict on touch
- Terminal: `min-h-dvh` (was `min-h-screen`), `overflow-x-hidden`, `min-w-0 break-all` on flex prompt rows, responsive `text-xs sm:text-sm`
- Sections: `px-4 sm:px-6`, `py-16 sm:py-24 lg:py-28`

## AI Agent (ask-ai command)
- `src/app/api/chat/route.ts` — system prompt is built at module load time from `profile.ts`
- Imports `PROFILE`, `SKILL_CATEGORIES`, `PROJECTS` → agent always has accurate, up-to-date context
- 60-word response limit enforced in system prompt rules
- Model: `claude-haiku-4-5-20251001`, `max_tokens: 512`, streaming via `ReadableStream`

## Navbar Scroll Behavior
- All nav links use `handleNavClick` — `e.preventDefault()` + `scrollIntoView({ behavior: 'smooth' })` + `history.pushState`
- Re-clicking the same section scrolls again (no browser no-op)
- Logo uses `handleLogoClick` — scrolls to top + pushState to `/`
- No Next.js `<Link>` used for anchor nav — plain `<a>` with imperative scroll

## README
- Fully overhauled — professional recruiter-facing README in the repo root
- Sections: badges, features, tech table, projects, getting started, env vars, Claude Code workflow, project structure, license

## Key Notes
- `github?` field on `Project` is optional — cards hide the GitHub link when absent.
- Tailwind v4 CSS-var syntax: `text-(--cyan)`, `bg-(--bg-elevated)`, etc.
- Security headers set in `next.config.ts`.
- `.env.local` holds `ANTHROPIC_API_KEY`, `RESEND_API_KEY`, `CONTACT_EMAIL` (gitignored).
- `.env.example` is committed as a safe template.
- Nir is **not a student** — no "CS Student", "internship", or student language anywhere.
