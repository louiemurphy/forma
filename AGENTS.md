# Forma project instructions

## Overview

Forma is a fictional AI-powered productivity SaaS platform built as a portfolio project. Work only on the currently assigned phase; do not implement future phases without explicit instruction.

## Technology stack

Use Next.js App Router, TypeScript in strict mode, Tailwind CSS v4, Motion for React, Lucide React, ESLint, Prettier, and npm.

## Engineering standards

- Prefer React Server Components; use Client Components only when necessary.
- Use the `@/` alias for imports from `src`. Keep dependencies and abstractions purposeful.
- Use semantic HTML, reusable components where appropriate, and avoid inline styles unless technically justified.
- Do not add a backend, database, authentication service, API keys, paid services, or shadcn/ui templates unless explicitly instructed.
- Verify changes with appropriate checks before claiming completion. Record actual results and known issues in `docs/PROGRESS.md` after each completed phase.

## Design principles

Aim for a premium editorial aesthetic: warm neutrals, sophisticated typography, generous whitespace, subtle borders, and realistic product interfaces. Avoid generic purple AI gradients, excessive rounded cards, glassmorphism, glowing buttons, random decorative icons, repetitive card layouts, and generic AI marketing copy.

## Accessibility

Use semantic landmarks and heading order, accessible names, keyboard-operable controls, visible focus states, sufficient color contrast, and reduced-motion support where animation is introduced. Test accessibility as features are added.

## Component organization

Place shared layout, section, and UI components in their respective `src/components` folders. Keep workspace-specific components, views, and data under `src/features/workspace`. Place shared hooks, utilities, and types in `src/hooks`, `src/lib`, and `src/types`. Do not create placeholder components or abstractions without a use.

For all future visual implementation, use `docs/DESIGN_SYSTEM.md` as the source of truth.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
