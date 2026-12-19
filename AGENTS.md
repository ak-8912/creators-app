# Project Development Guidelines

## Technology

- Next.js App Router
- TypeScript
- Tailwind CSS
- ShadCN UI
- Lucide React

## Design Rules

- Figma is the single source of truth.
- Maintain pixel-accurate implementation.
- Never introduce design changes without approval.
- Reuse existing design tokens.
- Never approximate available Figma assets.
- Follow the defined responsive layouts.

## Code Quality

- Prefer reusable components.
- Use strongly typed TypeScript.
- Avoid unnecessary dependencies.
- Avoid duplicate components.
- Keep components small and maintainable.
- Follow existing naming conventions.
- Do not modify unrelated files.

## Development Workflow

- Read DESIGN_SPECIFICATION.md before implementation.
- Inspect Figma before implementing a screen.
- Implement one screen at a time.
- Run lint and build checks.
- Validate the implementation in the browser.
- Document completed tasks and outstanding issues.

## Agent Handoff

Before ending a development session, update PROGRESS.md with:

- Completed tasks.
- Files modified.
- Current implementation status.
- Outstanding issues.
- Next recommended task.

Always read PROGRESS.md before continuing work.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
