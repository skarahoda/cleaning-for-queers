# Agent guide

## Stack

- Static Astro site with strict TypeScript (`astro/tsconfigs/strict`), Tailwind CSS 4 (`@tailwindcss/vite`), `class-variance-authority`, `oxlint`, `oxfmt`, and `pnpm`.

## Structure and conventions

- Use mobile-first styles and Tailwind's `sm` breakpoint (`40rem`, typically 640px) for mobile-to-desktop layout switches. Apply mobile styles by default and desktop overrides with `sm:`.
- `src/core/`: shared atomic Astro components. Control styling only through predefined props (do not expose `class`, `class:list`, or `style` props); apply external layout styles to wrappers.
- `src/pages/`: Astro file-based routes (`index.astro` is the homepage).
- `src/layouts/Layout.astro`: shared HTML document, metadata, and Fontsource font imports.
- `src/theme/global.css` and `src/theme/text.ts`: Tailwind theme tokens and CVA typography helper (`text({ variant })`).
- `public/`: static assets.
- Treat `dist/`, `.astro/`, and `node_modules/` as generated output; do not edit or commit them.

## Development and validation

Use Docker for all commands; do not run Node.js, pnpm, or Astro directly on the host.

- Start dev server: `docker compose up --build -d app` (http://localhost:4321)
- Run package commands: `docker compose exec app pnpm <command>`
- Validate changes: `docker compose exec app pnpm validate` (runs `check`, `lint`, `format:check`, and `build`)

Only update `AGENTS.md` when architecture, tooling, or workflows change—not for new components or minor edits.
