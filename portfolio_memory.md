# Portfolio Project Memory

## Project Goal
High-end CS student portfolio — premium, futuristic dark-mode site showcasing skills, projects, and career readiness to top-tier employers.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (`text-(--cyan)` CSS-var shorthand)
- **Animations**: Framer Motion
- **Fonts**: Geist Sans + Geist Mono via `next/font/google`
- **Email**: Resend
- **AI**: `@anthropic-ai/sdk` (claude-haiku-4-5-20251001)
- **Hosting**: Vercel (live, region: fra1)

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
    layout/Navbar.tsx       # Sticky, scroll-aware, glassmorphism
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

## Key Notes
- `github?` field on `Project` is optional — cards hide the GitHub link when absent.
- Tailwind v4 CSS-var syntax: `text-(--cyan)`, `bg-(--bg-elevated)`, etc.
- Security headers set in `next.config.ts`.
- `.env.local` holds `ANTHROPIC_API_KEY`, `RESEND_API_KEY`, `CONTACT_EMAIL` (gitignored).
- `.env.example` is committed as a safe template.
