# Agent guide

## Stack

- Static Astro site with React islands for interactive features, strict TypeScript (`astro/tsconfigs/strict`), Tailwind CSS 4 (`@tailwindcss/vite`), `class-variance-authority`, `oxlint`, `oxfmt`, and `pnpm`.

## Structure and conventions

- Use mobile-first styles and Tailwind's `sm` breakpoint (`40rem`, typically 640px) for mobile-to-desktop layout switches. Apply mobile styles by default and desktop overrides with `sm:`.
- `src/core/`: shared atomic components for Astro pages and React islands. Control styling only through predefined props (do not expose `class`, `class:list`, or `style` props); apply external layout styles to wrappers.
- `src/blocks/`: reusable, product-specific sections and composed components shared across pages.
- Colocate components with the feature or component family that owns them, regardless of directory. Give the owner a folder and put its private components in a `components/` subfolder. For example, a block can keep its private components under `src/blocks/<block>/components/`, and a compound `Select` can group its root, trigger, and option under `src/core/Select/`.
- `src/data/`: shared data and backend integrations used by features.
- `src/pages/`: Astro file-based route entry points. Keep these files focused on routing and rendering the corresponding feature.
- `src/features/`: page implementations, feature-specific data, and behavior. Place single-file features directly in this directory. Group multi-file features in their own folder and keep private components in its `components/` subfolder.
- `src/blocks/Layout/Layout.astro`: shared HTML document, metadata, and Fontsource font imports.
- `src/theme/global.css` and `src/theme/text.ts`: Tailwind theme tokens and CVA typography helper (`text({ variant })`).
- `src/icons/`: the only source directory for UI icons, including feature-specific icons. Use plain SVG imports in Astro and SVGR imports with `?react` in React. Keep favicon files in `public/`. Reuse existing SVG geometry across Astro and React. Add an SVG only for a distinct glyph. Set size, color, and opacity at the call site instead of exporting variants with the same geometry. Use `currentColor` for visible fills and strokes, and set color and responsive sizing with Tailwind utilities at the call site or on its wrapper.
- `public/`: static assets.
- Treat `dist/`, `.astro/`, and `node_modules/` as generated output; do not edit or commit them.

## Development and validation

Use Docker for all commands; do not run Node.js, pnpm, or Astro directly on the host.

- Start dev server: `docker compose up --build -d app` (http://localhost:4321)
- Run package commands: `docker compose exec app pnpm <command>`
- Validate changes: `docker compose exec app pnpm validate` (runs `check`, `lint`, `format:check`, and `build`)
- Start local Supabase with the Docker Compose command in the README.

Only update `AGENTS.md` when architecture, tooling, or workflows change—not for new components or minor edits.
