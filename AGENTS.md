# Agent guide

## Stack

- TanStack Start with React, strict TypeScript, Tailwind CSS 4 (`@tailwindcss/vite`), `class-variance-authority`, `oxlint`, `oxfmt`, and `pnpm`. Nitro targets Node.js for production.

## Structure and conventions

- Use `America/Toronto` when displaying an exact date and time to users. Include the time zone when showing a full timestamp.
- Use mobile-first styles and Tailwind's `sm` breakpoint (`40rem`, typically 640px) for mobile-to-desktop layout switches. Apply mobile styles by default and desktop overrides with `sm:`.
- `src/core/`: shared atomic React components. Control styling only through predefined props (do not expose `className` or `style` props); apply external layout styles to wrappers.
- `src/blocks/`: reusable, product-specific sections and composed components shared across pages.
- Colocate components with the feature or component family that owns them, regardless of directory. Give the owner a folder and put its private components in a `components/` subfolder. For example, a block can keep its private components under `src/blocks/<block>/components/`, and a compound `Select` can group its root, trigger, and option under `src/core/Select/`.
- `src/data/`: shared data and backend integrations used by features. Use `*.functions.ts` modules for TanStack Start server functions. Isolate credentials and backend clients in `*.server.ts` modules.
- `src/routes/`: TanStack Router file-based entry points. Keep route metadata, search validation, loaders, and rendering entry points here. Vite generates `src/routeTree.gen.ts` during development and builds.
- `src/features/`: page implementations, feature-specific data, and behavior. Place single-file features directly in this directory. Group multi-file features in their own folder and keep private components in its `components/` subfolder.
- `src/routes/__root.tsx`: shared HTML document, default metadata, and Fontsource font imports. `src/blocks/Layout/Layout.tsx` provides the shared site frame.
- `src/theme/global.css` and `src/theme/text.ts`: Tailwind theme tokens and CVA typography helper (`text({ variant })`).
- `src/icons/`: the only source directory for UI icons, including feature-specific icons. Use SVGR imports with `?react`. Keep favicon files in `public/`. Reuse existing SVG geometry and add an SVG only for a distinct glyph. Set size, color, and opacity at the call site instead of exporting variants with the same geometry. Use `currentColor` for visible fills and strokes, and set color and responsive sizing with Tailwind utilities at the call site or on its wrapper.
- `public/`: static assets.
- Treat `dist/`, `.output/`, `.nitro/`, `.tanstack/`, and `node_modules/` as generated output. Commit the generated route tree with route changes so standalone type checking works from a fresh checkout.

## Development and validation

Use Docker for all commands. Run Node.js and pnpm only in Docker.

- Start dev server: `docker compose up --build -d app` (http://localhost:4321)
- Run package commands: `docker compose exec app pnpm <command>`
- Validate changes: `docker compose exec app pnpm validate` (runs `check`, `lint`, `format:check`, and `build`)
- Start local Supabase with the Docker Compose command in the README.

Only update `AGENTS.md` when architecture, tooling, or workflows change—not for new components or minor edits.
