# 0001 — Stack and project layout

## Status

Accepted (PR 1, skeleton)

## Decisions

- **Framework**: Nuxt 4 with the `app/` source directory; Nitro server routes under `server/`.
- **Database**: PostgreSQL 17 (Docker Compose locally) accessed through Drizzle ORM with the `postgres` (postgres-js) driver. Migrations live in `server/db/migrations` and are never edited after merge.
- **Health check**: a small `app_meta` key/value table seeded with `schema_version` by the first migration. `GET /api/health` reads it, so the endpoint proves both connectivity and that migrations ran.
- **Layering**: services in `server/services` receive the database as a parameter (testable without Nuxt); endpoints stay thin; components reach the API through composables.
- **Validation**: Zod schemas in `shared/schemas`, types derived with `z.infer`.
- **UI**: Nuxt UI on Tailwind CSS v4.
- **i18n**: `@nuxtjs/i18n`, French default, `prefix_except_default` URL strategy, cookie-based language detection. Messages live only in `i18n/locales/*.json`.
- **Tooling**: ESLint (flat config via `@nuxt/eslint`) with Prettier formatting rules, Vitest for unit tests. Playwright is introduced in PR 2 with the first E2E flow.
- **TypeScript** is pinned to 5.9 because the ESLint TypeScript plugins do not yet support 7.x.
