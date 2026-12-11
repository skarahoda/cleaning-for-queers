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

## Local Supabase

From the repository root, start local Supabase with Auth, the quote API, Storage, and Studio.

```sh
docker compose run --rm --build supabase start \
  --exclude realtime,imgproxy,mailpit,logflare,vector,supavisor,edge-runtime
docker compose run --rm supabase migration up
docker compose run --rm supabase status
```

Copy `.env.example` to `.env.development.local` and set `SUPABASE_PUBLISHABLE_KEY` and `SUPABASE_SECRET_KEY` to the local keys from `supabase status`. Run `docker compose up -d app` to apply the environment change. Submit a test request at http://localhost:4321/quote and inspect the `quote_requests` table in Studio at http://localhost:54323. Photos appear in the private `quote_requests` Storage bucket under the quote ID.

To test sign-in, create a confirmed email/password user under Authentication → Users in Studio. Open http://localhost:4321/sign-in to sign in. The placeholder at http://localhost:4321/quote-requests redirects to the landing page without a session.

Run `migration up` again after pulling new migrations. To restart with different startup options, stop the stack first. Stopping preserves local database data.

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

Commit both `package.json` and `pnpm-lock.yaml`. Named volumes persist after `docker compose down`. Use `docker compose down --volumes` to reset the Compose-managed dependency and CLI caches.

## Structure

- `src/core/` contains reusable React components.
- `src/routes/` contains TanStack Router file-based routes, including the shared document shell in `__root.tsx`.
- `src/features/` contains page implementations.
- `src/data/` contains shared data, typed server functions, and server-only integrations.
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

For live quote submissions, apply the migrations to the hosted Supabase project before deploying the app. Set `SUPABASE_URL` and `SUPABASE_SECRET_KEY` in the app server's runtime environment. The Node.js server handles quote submissions and photo uploads with the `submitQuote` TanStack Start server function. If a photo upload fails, the quote stays saved and the server logs the failure.

For staff sign-in, also set `SUPABASE_PUBLISHABLE_KEY` on the app server. In the hosted Supabase dashboard, turn off **Allow new users to sign up** in the Auth settings and create confirmed email/password users under **Authentication → Users**. Share the direct `/sign-in` URL with staff.

To enable quote emails, set `RESEND_API_KEY`, `QUOTE_EMAIL_FROM`, and `QUOTE_EMAIL_TO` on the app server. `QUOTE_EMAIL_FROM` sends both emails. Use an address on a domain verified in Resend. `QUOTE_EMAIL_TO` receives new quote notifications and replies to customer confirmations. Set `BASE_URL` to the browser-facing site URL to include a detail link in staff notifications. If a send fails, the quote stays saved and the server logs the failure.

For local testing without a verified domain, set `QUOTE_EMAIL_FROM=onboarding@resend.dev` and set `QUOTE_EMAIL_TO` to the email address on your Resend account. Enter that same address on the quote form so both test emails can reach your inbox.
