FROM node:24-alpine
WORKDIR /app

RUN npm install --global pnpm@12.26.0

EXPOSE 4321
CMD ["sh", "-c", "pnpm install --frozen-lockfile && pnpm dev --host 0.0.0.0"]
