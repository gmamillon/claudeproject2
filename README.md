# Showcase

Web platform of online "universe pages" for artists and cultural projects. See `docs/mvp.md` for the current scope.

## Requirements

- Node.js >= 22.21 (see `.nvmrc`)
- pnpm
- Docker (for local PostgreSQL)

## Getting started

```bash
cp .env.example .env
docker compose up -d
pnpm install
pnpm db:migrate
pnpm dev
```

The app runs on http://localhost:3000. `GET /api/health` checks the database connection.

## Commands

| Command                                | Purpose                 |
| -------------------------------------- | ----------------------- |
| `pnpm dev`                             | Dev server              |
| `pnpm lint`                            | ESLint                  |
| `pnpm typecheck`                       | Nuxt/vue-tsc type check |
| `pnpm test`                            | Vitest                  |
| `pnpm db:generate` / `pnpm db:migrate` | Drizzle migrations      |
