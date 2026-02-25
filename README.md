# nir.dev — Developer Portfolio

> A high-end, futuristic developer portfolio with an interactive terminal, AI career agent, and animated project showcase. Built for developers who want their GitHub to speak for itself.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-nir.dev-00d9ff?style=flat-square&logo=vercel&logoColor=white)](https://portfolio-seven-beryl-20.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=flat-square&logo=vercel)](https://vercel.com)

---

## ✨ Key Features

- **Interactive Terminal Hero** — A fully functional browser terminal with a command system (`help`, `whoami`, `skills`, `projects`, `contact`), command history navigation (↑↓), and boot sequence animation.
- **AI Career Agent** — Type `ask-ai` in the terminal to enter a live conversation with a Claude-powered agent that knows my full background, skills, and projects. Streams responses in real time.
- **Responsive Dark Mode UI** — Pixel-perfect on mobile (375px+) and desktop (1440px+). Glassmorphism cards, neon cyan/purple accents, and a subtle grid background texture.
- **Single Source of Truth** — All content (bio, skills, projects, contact) lives in one file (`src/lib/profile.ts`). Updating it updates the terminal, project cards, skills grid, and contact section simultaneously.
- **Animated Project Showcase** — Filterable project cards with Framer Motion entry and hover animations.
- **Contact Form** — Working email delivery via Resend API.

---

## 🛠 Tech Stack

| Layer       | Technology                                                  |
|-------------|-------------------------------------------------------------|
| Framework   | [Next.js 15](https://nextjs.org) (App Router)              |
| Language    | [TypeScript](https://typescriptlang.org)                   |
| Styling     | [Tailwind CSS v4](https://tailwindcss.com)                 |
| Animations  | [Framer Motion](https://www.framer.com/motion)             |
| AI          | [Anthropic API](https://anthropic.com) — claude-haiku-4-5  |
| Email       | [Resend](https://resend.com)                               |
| Fonts       | Geist Sans + Geist Mono via `next/font`                    |
| Hosting     | [Vercel](https://vercel.com) (region: fra1)                |

---

## 🚀 Featured Projects

### PhoneStop — E-commerce & Business Management System
A full-stack e-commerce platform tailored for a physical cellular store. Features a dynamic storefront, secure admin dashboard, automated inventory management with low-stock alerts, and an AI-driven financial module that processes invoices and tracks supplier debts using LLMs.

**Stack:** React · Node.js · Tailwind CSS · SQLite · Anthropic API · Recharts

---

### Developer Portfolio *(this project)*
The site you're looking at. An interactive terminal experience, streaming AI agent, animated project showcase, and contact form — all driven from a single data file.

**Stack:** Next.js · TypeScript · Tailwind CSS · Framer Motion

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Noogra/portfolio.git
cd portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root (see `.env.example` for reference):

```env
ANTHROPIC_API_KEY=your_anthropic_api_key
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=your_email@example.com
```

| Variable            | Description                                      |
|---------------------|--------------------------------------------------|
| `ANTHROPIC_API_KEY` | Powers the `ask-ai` terminal agent               |
| `RESEND_API_KEY`    | Sends contact form emails                        |
| `CONTACT_EMAIL`     | The inbox that receives contact form submissions |

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Customize your content

Everything is in one file:

```
src/lib/profile.ts   ← edit this to make it yours
```

Update your name, bio, skills, projects, and contact links — the terminal, cards, and contact section all update automatically.

---

## 🤖 Built with an AI-Agent Workflow

This project was built end-to-end using **[Claude Code](https://claude.ai/code)** — Anthropic's agentic CLI that writes, edits, and refactors code autonomously inside your terminal.

The entire architecture, component structure, Single Source of Truth pattern, mobile responsiveness, and AI integration were designed and implemented through a Claude Code workflow. This reflects a modern approach to development where AI agents handle implementation while the developer focuses on direction and product decisions.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── chat/route.ts        # AI streaming endpoint
│   │   └── contact/route.ts     # Contact form → Resend
│   ├── layout.tsx               # Root layout, metadata, Navbar, Footer
│   └── page.tsx                 # Page composition
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx           # Sticky nav with hamburger menu
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── TerminalHero.tsx     # Interactive terminal + AI mode
│   │   ├── ProjectShowcase.tsx  # Filterable project cards
│   │   ├── SkillsSection.tsx    # Skills grid
│   │   └── ContactSection.tsx   # Contact form + links
│   └── ui/
│       └── ProjectCard.tsx
└── lib/
    ├── profile.ts               # ← SINGLE SOURCE OF TRUTH
    ├── terminal-commands.ts     # Dynamic terminal command registry
    ├── projects-data.ts         # Re-exports from profile.ts
    └── skills-data.ts           # Re-exports from profile.ts
```

---

## 📄 License

MIT — feel free to use this as a base for your own portfolio. A credit or a star is appreciated.
