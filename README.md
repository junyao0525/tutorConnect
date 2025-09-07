# tutor Connect

Modern monorepo for the "tutor Connect" student-lifestyle project.

This README preserves the original project metadata and adds clear, developer-friendly setup, run, and structure guidance for the monorepo and the `apps/user` Next.js frontend.

---

## Project details

- Group name: c0d3r
- Track: Student Lifestyle (Tutoring)
- Title: tutor Connect

### Team members

1. Ho Chun Yao
2. Ong Yu Zhe
3. Lim Seng Yik
4. Tan Yu Jing

---


### Problem statement

1. Students struggle to find affordable, personalized tutoring tailored to their learning style and pace.
2. Tutors often have rich resources but lack effective channels to reach and engage learners.
3. Tutors face heavy operational workloads — from lesson preparation, scheduling, and grading, to managing communication — leaving them with less time for actual teaching.

---

### Feature

- **Real-time Chat** – Instant messaging and video call between student, tutor .
- **AI-Assisted Chat** – Students receive on-demand answers; tutors get performance insights and teaching recommendations.  
- **AI Knowledge Base** – Tutor-uploaded resources fuel AI-generated summaries, quizzes, and flashcards (RAG-enabled).  
- **Hybrid Architecture** – Real-time data via Firebase; structured AI-driven search and analytics via PostgreSQL + pgvector.  

---

## Quick overview

This is a pnpm-managed monorepo with multiple apps and packages.

- Root scripts live in `package.json` and proxy to workspace packages.
- Primary app you'll interact with during development: `apps/user` (Next.js 15 app).
- There is a minimal `apps/backend` Express app.

---

## Requirements

- Node.js >= 18.20.8 (see `package.json` engines)
- pnpm (the repo uses `pnpm` as package manager; v9.x recommended)

---

## Setup (local)

1. Install dependencies at the monorepo root (installs for all workspaces):

```bash
pnpm install
```

2. Start the frontend (user app) in development:

```bash
pnpm dev:user
```

This runs the `dev` script inside `apps/user` (Next.js).

3. Build the frontend for production (from root):

```bash
pnpm build:user
```

4. Run tests / linters (where available):

```bash
pnpm lint
pnpm test
```

Note: `apps/backend` is a minimal Express package — run it from its folder if needed with `node` or add scripts.

---

## apps/user (frontend) — details

- Framework: Next.js (app dir)
- React version: 19
- Tailwind CSS / Radix / Lucide used across components

Important scripts in `apps/user/package.json`:

- `dev` — run Next.js in dev (used via `pnpm dev:user`)
- `build` — build Next.js app
- `start` — start Next.js production server

Dependencies of note:

- `next`, `react`, `react-dom` — core framework
- `lucide-react` — icons
- `@radix-ui/react-tabs` — primitive tabs
- `date-fns`, `react-day-picker` — date utilities and UI
- `tailwindcss` — styling pipeline (configured in project)

Frontend structure (partial):

- `apps/user/src/app` — Next.js app routes and pages
  - `dashboard/student/messages/page.tsx` — student messages view
  - `app/home`, `components`, `utils`, and others
- `packages/core` — shared code used by the frontend

If you modify components or install new packages, run `pnpm install` at repo root to update the lockfile.

---

## Development notes & tips

- If you see TypeScript or lint build errors after edits, run:

```bash
pnpm lint
```

- When creating or editing a Next.js page under `apps/user/src/app`, remember to keep `"use client"` at the top of client components.
- Use the workspace scripts from root (for convenience) — they correctly filter to the `user` workspace.

---

## Project layout (top-level)

```
.
├─ apps/
│  ├─ backend/        # small express app
│  └─ user/           # Next.js frontend (primary)
├─ packages/
│  └─ core/           # shared code and types
├─ package.json       # monorepo scripts
└─ pnpm-workspace.yaml
```

---

## Troubleshooting

- If `pnpm dev:user` fails, inspect the output and try running `pnpm --filter user dev` directly in `apps/user`.
- Common causes: Node version mismatch, missing `pnpm install`, or TypeScript errors in modified files.
