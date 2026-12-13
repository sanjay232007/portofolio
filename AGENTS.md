<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Project conventions

- Keep routes and route-specific UI in `src/app`.
- Put reusable presentation components in `src/components` and future domain modules in `src/features`.
- Keep external-service clients and framework-neutral utilities in `src/lib`; do not expose secrets to client components.
- Use the `@/*` alias for imports from `src`.
- Prefer server components. Add `"use client"` only when browser state, effects, or event handlers require it.
- Maintain strict TypeScript. Avoid `any` and validate all external input at application boundaries.
- Before completing a change, run `npm run lint`, `npm run typecheck`, and `npm run build` when practical.
- Do not add authentication, database access, AI integrations, or deployment configuration unless the active sprint explicitly requires it.
