# MVP : vertical slice

## Goal
A creator signs up, builds a page with a handful of blocks, themes it, publishes it. A visitor sees it as a fast, SEO-friendly, server-rendered page and can favorite it.

## Included
- E-mail/password auth, e-mail verification, profile, creator space
- Pages: title, unique slug (`/p/{slug}`), type, summary, cover, states `draft` / `published` / `unlisted`
- Block editor with autosave, undo/redo, drag and drop
- Blocks: rich text, image, gallery, embed (YouTube, Spotify), button, columns
- Page theme (palette, fonts, background)
- Image upload (local disk in dev, S3-compatible later) with resizing
- Embed consent (click-to-load)
- SEO and Open Graph, version history
- Search using PostgreSQL full-text search, favorites
- FR/EN interface

## Excluded (later)
Shop and Stripe, cross-page references, advanced moderation, imported video, audio upload, real-time collaboration, Meilisearch, Redis/queues, custom domains.

## PR breakdown

Each PR must pass `pnpm lint && pnpm typecheck && pnpm test` and be demoable.

| # | PR | Content | Done when |
|---|---|---|---|
| 1 | **Skeleton** | Nuxt 4 scaffold, strict TS, ESLint/Prettier, Docker Compose (Postgres), Drizzle setup, i18n FR/EN, CI (GitHub Actions), `.env.example` | App runs, CI green, one DB read works |
| 2 | **Auth and profiles** | Better Auth, sign up/in/out, e-mail verification, password reset, `user` + `creator_profile`, route guards | A user can register, log in and activate creator space (E2E test) |
| 3 | **Page model and dashboard** | `page` + `page_version` tables, page create/list/rename/delete, slug rules, states, dashboard | Creator manages a list of empty pages |
| 4 | **Block schema and registry** | Zod document schema (versioned), block registry, 2 blocks (text, image placeholder), shared render components, public SSR route `/p/{slug}` | Hand-written JSON renders on the public page |
| 5 | **Editor core** | Canvas, palette, inspector, add/remove/duplicate/reorder, Pinia store, undo/redo, autosave, save indicator | Creator edits a page visually and reloads without loss |
| 6 | **Remaining blocks and theme** | Gallery, button, columns, rich text (TipTap), theme editor, per-block style settings, responsive preview | Page with 6+ block types and a custom theme |
| 7 | **Media** | Presigned or direct upload, validation (real MIME, size), resizing/WebP, EXIF strip, dominant color, media library, quota | Upload an image and use it in a block and as cover |
| 8 | **Embeds and consent** | URL detection, domain allowlist, oEmbed, sandboxed iframe, click-to-load, `embed` block | YouTube and Spotify embeds work only after consent |
| 9 | **Publish, versions, SEO** | Publish/unpublish, version history (last 20) and restore, preview link for drafts, OG tags, sitemap, schema.org | Shared link shows a correct preview card |
| 10 | **Discovery and favorites** | Postgres FTS with typo tolerance (`pg_trgm`), search page with type filter, favorites and "My favorites" page | Page found by name/tag/type; favorite appears in list |
| 11 | **Hardening** | axe a11y checks, Lighthouse >= 90 on public page, rate limiting, CSP headers, report button (minimal), E2E suite, deploy | All MVP acceptance criteria pass |

## Acceptance criteria
1. A user creates an account, activates the creator space, creates a page, picks a theme, adds at least 6 block types, uploads an image, embeds a YouTube video and a Spotify track, and publishes.
2. The public page is server-rendered, responsive, has correct share metadata, and respects embed consent.
3. The page is searchable by name, tag and type, tolerating typos.
4. A logged-in visitor favorites the page and finds it in "My favorites".
5. No critical axe error; Lighthouse >= 90 on the demo public page.
6. Unit and E2E tests for these flows run in CI.

## Open decisions (settle before the PR that needs them)
- Hosting (before PR 1 deploy): EU VPS with Coolify vs PaaS.
- Project name and basic visual identity (before PR 3).
- Media storage in production (before PR 7): Cloudflare R2, Scaleway, or local volume at first.
