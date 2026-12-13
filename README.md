# Sanjay's Developer Portfolio

A production-oriented personal portfolio for a Computer Science and Engineering student pursuing software development, AI/ML, and full-stack engineering roles. The public portfolio includes two source-reviewed project case studies and interactive SVG demonstrations.

## Stack

- Next.js App Router and React
- TypeScript with strict mode
- Tailwind CSS
- ESLint

Supabase/PostgreSQL, an administrator dashboard, and Kage AI are intentionally deferred.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Sprint 02 adds the shared design system. With the development server running, open [the preview](http://localhost:3000/design-system). See [the design guide](docs/DESIGN_SYSTEM.md) for theme tokens, component usage and accessibility conventions.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Project structure

```text
src/
  app/          App Router routes, layouts, and global styles
  components/   Reusable shared UI and layout components
  features/     Portfolio data, SVG diagrams and reusable sections
  lib/          Framework-neutral utilities and service boundaries
  types/        Shared TypeScript types
docs/           Product, architecture, design, and delivery documentation
```

Visit `/`, `/about`, `/projects`, `/skills`, `/certifications` and `/contact`. The catalog links to `/projects/movie-finder` and `/projects/hand-gesture-cursor`. Use a pointer, Tab and Enter, or tap the simulation controls. Clipboard access needs localhost or a secure origin.

On a fresh checkout, run `npx next typegen` before standalone type-checking to generate App Router types. The production build generates them too. No service credentials are needed.

Edit public records under `src/features/portfolio`. See the [architecture](docs/ARCHITECTURE.md), [decision record](docs/DECISIONS.md) and [progress log](docs/PROGRESS.md).
