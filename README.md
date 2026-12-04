# Cleaning for Queers

Static Astro website using strict TypeScript, Tailwind CSS, pnpm, oxlint, and oxfmt. All development and checks run in Docker; only Docker with Compose is required on the host.

## Development

```sh
docker compose up --build -d app
```

Open http://localhost:4321. Source files are mounted into the container, so edits reload automatically. Set `DEV_PORT` to change the host port. Dependencies, Astro's generated files, and build output use named volumes to keep them separate from host installations.

Compose runs in the background; Astro stays in the foreground inside its container so Docker can manage its lifecycle.

```sh
docker compose logs -f app
docker compose ps
docker compose stop app
docker compose down
```

The app service installs from the frozen lockfile at startup. After pulling dependency changes, restart it with `docker compose restart app`. Rebuild with `docker compose up --build -d app` after Dockerfile or tooling changes.

## Commands

Run commands in the running development container:

```sh
docker compose exec app pnpm check
docker compose exec app pnpm lint
docker compose exec app pnpm lint:fix
docker compose exec app pnpm format
docker compose exec app pnpm format:check
docker compose exec app pnpm build
docker compose exec app pnpm validate
```

`validate` runs type, lint, formatting, and production build checks. To run checks without starting the server:

```sh
docker compose run --rm --no-deps app sh -c 'pnpm install --frozen-lockfile && pnpm validate'
```

Manage dependencies in Docker too (substitute the package name):

```sh
docker compose exec app pnpm add <package>
docker compose exec app pnpm add -D <package>
```

Commit both `package.json` and `pnpm-lock.yaml`. Named volumes persist after `docker compose down`; `docker compose down --volumes` resets dependencies and generated output when an intentional clean reset is needed.

## Structure

- `src/core/`: reusable atomic Astro components, including `Logo.astro` and `Button.astro`.
- `src/pages/`: file-based routes.
- `src/layouts/Layout.astro`: shared HTML layout and metadata.
- `src/theme/global.css`: Tailwind entry point.
- `public/`: static assets.

Tailwind uses its Vite plugin. TypeScript uses Astro's strict configuration. `pnpm check` validates Astro components alongside oxlint's supported source files; run both through the Docker commands above.

## Production build

Docker is only a local development environment; no production container or deployment configuration is provided. `docker compose exec app pnpm build` generates the static site in the container's `/app/dist` volume. To export it for a static host:

```sh
docker compose exec app pnpm build
docker compose cp app:/app/dist ./dist
```
