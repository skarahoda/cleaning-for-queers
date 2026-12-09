FROM node:24-alpine AS base
WORKDIR /app

RUN npm install --global pnpm@12.26.0

FROM base AS development
EXPOSE 4321
CMD ["sh", "-c", "pnpm install --frozen-lockfile && pnpm dev --host 0.0.0.0"]

FROM base AS build
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM node:24-alpine AS production
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4321
COPY --from=build /app/.output ./.output
USER node
EXPOSE 4321
CMD ["node", ".output/server/index.mjs"]
