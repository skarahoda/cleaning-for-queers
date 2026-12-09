# Cleaning for Queers

TanStack Start website using React, strict TypeScript, Tailwind CSS, pnpm, oxlint, and oxfmt. All development and checks run in Docker. Only Docker with Compose is required on the host.

## Development

```sh
docker compose up --build -d app
```

Open http://localhost:4321. Source files are mounted into the container, so edits reload automatically. Set `DEV_PORT` to change the host port. Dependencies use a named volume, and build output is written to the ignored `.output/` directory.

Compose runs in the background. Vite stays in the foreground inside its container so Docker can manage its lifecycle.

```sh
docker compose logs -f app
docker compose ps
docker compose stop app
docker compose down
```

The app service installs from the frozen lockfile at startup. After pulling dependency changes, restart it with `docker compose restart app`. Rebuild with `docker compose up --build -d app` after Dockerfile or tooling changes.

## Local quote submissions

Start the Dockerized Supabase stack from the repository root. The Compose tooling service runs a pinned Supabase CLI and uses Docker to start Postgres, the Supabase API, and Studio.

```sh
docker compose run --rm --build supabase start -x realtime,storage-api,imgproxy,mailpit,logflare,vector,supavisor,edge-runtime
docker compose run --rm supabase migration up
docker compose run --rm supabase status
```

Copy `.env.example` to `.env.development.local` and set `SUPABASE_SECRET_KEY` to the local secret key from `supabase status`. A legacy `service_role` key also works in this variable. The app container reaches the API at `http://host.docker.internal:54321`. Run `docker compose up -d app` after changing the file so Compose applies the updated runtime environment. Visit `http://localhost:4321/quote` to send a test request and inspect `quote_requests` in Studio at `http://localhost:54323`.

Run `migration up` again after pulling new migrations. Stop the stack with the following command.

```sh
docker compose run --rm supabase stop
```

Use `docker compose run --rm supabase db reset` only when you intend to clear the local database and replay all migrations.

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

- `src/core/` contains reusable React components.
- `src/routes/` contains TanStack Router file-based routes, including the shared document shell in `__root.tsx`.
- `src/features/` contains page implementations.
- `src/data/` contains shared data, the quote tRPC procedure, typed server functions, and server-only integrations.
- `src/theme/global.css` is the Tailwind entry point.
- `public/` contains static assets.

Vite generates `src/routeTree.gen.ts` when starting dev or building. Include the regenerated tree with route changes so `pnpm check` can run from a fresh checkout.

## Production build

The production image runs the Nitro Node.js server on port 4321. It serves prerendered HTML for `/`, `/about`, and `/services`. `/quote` renders per request and streams its deferred data.

```sh
docker build --target production -t cleaning-for-queers .
docker run --rm -p 4321:4321 --env-file .env.production cleaning-for-queers
```

For a Node.js host that accepts a build artifact, package the entire `.output/` directory and start it with `pnpm start` or `node .output/server/index.mjs`. Set `HOST` and `PORT` as needed. Forward streaming responses without buffering if a reverse proxy sits in front of the server.

For live quote submissions, apply the migrations to the hosted Supabase project and set `SUPABASE_URL` and `SUPABASE_SECRET_KEY` in the app server's runtime environment. The Node.js server handles quote submissions with the `quote.submit` tRPC mutation. After verifying submissions on the new deployment, remove the old `submit-quote` Edge Function from the hosted project.
