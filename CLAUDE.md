# Showcase (working name)

Web platform of online "universe pages" for artists and cultural projects: a visual block editor, public SSR pages, discovery, favorites. Shop and cross-page references come later.

- Full vision: `docs/spec.md` (reference only, do not implement beyond the current MVP).
- Current scope and PR breakdown: `docs/mvp.md`. **Only build what is listed there.**

## Stack
Nuxt 4 (Vue 3, `<script setup lang="ts">`, Nitro server routes), TypeScript strict, PostgreSQL + Drizzle ORM, Zod, Better Auth, Tailwind v4 + Nuxt UI, Pinia, TipTap, @nuxtjs/i18n (FR/EN), Vitest, Playwright. Package manager: `pnpm`.

Not in the MVP (do not add): Redis, BullMQ, Meilisearch, Stripe, Mux, Sentry.

## Commands
- `pnpm dev` : dev server
- `pnpm lint` / `pnpm typecheck` / `pnpm test` : run all three before every commit
- `pnpm test:e2e` : Playwright
- `docker compose up -d` : local PostgreSQL
- `pnpm db:generate` / `pnpm db:migrate` : Drizzle migrations

## Rules
- **Language**: all code, comments, commits, docs and test names in English. User-facing strings only in `i18n/locales/*.json`, never hardcoded in components.
- **Source of truth**: Zod schemas in `shared/schemas`; derive types with `z.infer`, never duplicate types.
- **Architecture**: business logic in `server/services`; API endpoints stay thin (validate, call service, respond). Components reach the API only through composables.
- **Page content** is a versioned JSON document (see spec section 5.5), never raw HTML.
- **Blocks**: one folder per block in `app/components/blocks/` (schema, render, editor, defaults), registered in the block registry. Never add block-specific cases to the editor core.
- **Security**: no `v-html` without sanitization; validate every input with Zod; check authorization server-side in every endpoint; no secrets in the repo (keep `.env.example` current).
- **Database**: migrations are versioned and never edited after merge.
- **Tests**: business logic has Vitest tests; critical flows (auth, publish) have Playwright tests.

## Workflow
- Start each task in plan mode: propose a plan, wait for approval, then implement in small verifiable steps.
- One increment = one branch = one PR. Conventional Commits (`feat:`, `fix:`, `chore:`...).
- Check UI changes in the running app before saying they are done.
- Record architecture decisions in `docs/adr/NNNN-title.md`.
