# Agent guide

## Project and stack

Cleaning for Queers is currently a minimal static Astro website with a coming-soon homepage. There is no backend, database, or external service integration yet.

- Use pnpm for dependency management and scripts. Commit `pnpm-lock.yaml` with dependency changes; do not introduce other package-manager lockfiles.
- `package.json` specifies pnpm 12.26.0 and Node.js >=22.23.4. The development container uses Node.js 24 Alpine. Keep the pnpm version in the Dockerfile aligned with `packageManager`.
- Use Astro and strict TypeScript (`astro/tsconfigs/strict`). TypeScript is currently on version 6 for compatibility with the Astro checking dependencies.
- Use Tailwind CSS 4 through `@tailwindcss/vite` in `astro.config.mjs`, with its CSS import in `src/theme/global.css`.
- Use oxlint (with `oxlint-tsgolint` for type-aware rules) for linting and oxfmt for formatting. Their configuration lives in `.oxlintrc.json` and `.oxfmtrc.json`.

## Project structure

- `src/core/`: reusable atomic Astro components, including `Logo.astro`. Put shared atomic components here; keep page-specific compositions with their pages. Core component styling is controlled only through predefined props (such as size and theme); do not expose class, className, class:list, or style props. Apply external layout styles to wrappers. `Logo` supports `size="full" | "compact"` and `theme="light" | "dark"`, defaults to full/light, and uses CVA variants and an inline SVG with exact full/compact paths and inherited theme color. Use compact for mobile navigation.
- `src/pages/`: Astro file-based routes; `index.astro` is the homepage.
- `src/layouts/Layout.astro`: shared HTML document, typed title and description props, metadata, and global stylesheet import.
- `src/theme/global.css`: Tailwind entry point, brand colors, font families, and shared styles.
- `src/theme/text.ts`: CVA typography helper; use `text({ variant: 'display-xl' })` for type styles. Mobile sizes are the default; desktop sizes start at Tailwind `sm` (640px). Colors are applied separately. Use explicit pixel font sizes and design line heights; keep variant classes as plain strings.
- Bricolage Grotesque and Nunito Sans are bundled locally through Fontsource variable packages imported in the shared layout.
- `public/`: static assets copied into the build.
- `astro.config.mjs`: Astro and Vite configuration.
- `Dockerfile`: development environment with Node.js and pnpm.
- `compose.yaml`: single `app` service with source mounts and isolated dependency/build volumes.
- `README.md`: setup and usage instructions.

Treat `dist/`, `.astro/`, and `node_modules/` as generated output; do not edit or commit them. Keep environment secrets out of source control and the Docker build context.

## Development

Use Docker for all development, dependency management, formatting, checks, and builds. Do not run Node.js, pnpm, or Astro directly on the host. Only Docker with Compose is required locally.

Start development in the background through Compose:

```sh
docker compose up --build -d app
```

Open http://localhost:4321 (override with `DEV_PORT`). Use `docker compose logs -f app`, `docker compose ps`, and `docker compose stop app` to manage it. Keep Astro in the foreground inside the container; do not use Astro's `--background` flag there, since Docker manages the process lifecycle.

Source is bind-mounted for hot reload. Named volumes isolate `node_modules/`, `.astro/`, and `dist/` from the host. The service runs `pnpm install --frozen-lockfile` at startup. Restart it after pulling lockfile changes; rebuild it after Dockerfile or tooling changes.

Run package commands with `docker compose exec app pnpm ...`, including `add`, `add -D`, and `remove`. Commit manifest and lockfile changes together. For a command without a running app server, use `docker compose run --rm --no-deps app sh -c 'pnpm install --frozen-lockfile && pnpm <command>'`.

Reuse the shared layout for pages. Keep the static build model in mind when adding functionality: server-side features require an intentional runtime and deployment change.

## Validation

Run all commands below inside Docker with `docker compose exec app`, for example `docker compose exec app pnpm validate`.

- `pnpm check`: Astro and TypeScript diagnostics, including Astro components.
- `pnpm lint`: oxlint checks for supported source files.
- `pnpm lint:fix`: automatic lint fixes.
- `pnpm format`: apply oxfmt formatting.
- `pnpm format:check`: verify formatting.
- `pnpm build`: generate the static production site in `dist/`.
- `pnpm validate`: run type, lint, formatting, and build checks together.

Run `pnpm validate` after application or configuration changes. For documentation-only edits, check formatting. Add focused behavioral verification when the change warrants it; linting alone does not validate Astro components or runtime behavior.

## Docker and Compose

Docker is only for local development and verification. The single-stage Dockerfile installs pnpm; its default command installs dependencies from the frozen lockfile and starts Astro. Compose bind-mounts the project and provides named volumes for dependencies and generated output. There is no production Docker image, Nginx configuration, or production Compose profile.

Run `docker compose exec app pnpm build` to verify the production static build. Output stays in the container's `/app/dist` volume; export it with `docker compose cp app:/app/dist ./dist` when needed for a static host. Production deployment is not configured in this repository.

After container-related changes, run `docker compose config --quiet` and `docker compose build`, verify development serving and source updates, and run validation in Docker. Clean up containers and networks created for verification. Do not remove persistent volumes unless an intentional reset is needed.

## Documentation references

Full Astro documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Keep this guide current

Agents must update `AGENTS.md` in the same change whenever an important development changes how future work should be done. This includes:

- Structural changes to directories, routing, layouts, or application architecture.
- New external data sources, APIs, services, authentication, or other integrations.
- Changes to the stack, package manager, runtime requirements, or tooling.
- New or changed environment configuration, build, deployment, Docker, or validation workflows.
- Significant project conventions or constraints that future agents need to follow.

Document the resulting structure and workflow, relevant configuration locations, and required setup or verification. For integrations, describe their purpose and required environment variable names without recording credentials. Remove outdated guidance and update `README.md` when user-facing setup changes. Keep this file concise and factual; it is an operating guide, not a chronological changelog. Minor copy or styling edits do not require an update unless they establish a new convention.
