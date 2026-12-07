# AGENTS.md

Guidance for AI coding agents (and humans) working in this repository.

## Project shape

- `apps/web` — Next.js App Router marketing site + the `/workspaces` SPA shell (`src/main.tsx`, mounted via `app/[...path]/page.tsx`). Deployed to Vercel.
- `apps/api` — Express API. Verifies Supabase bearer tokens and serves workspace data from Postgres via Prisma.
- `packages/database` — Prisma schema, migrations, and a thin `PrismaClient`/`Prisma` re-export consumed by both apps.
- `docs/` — living product, architecture, roadmap and status notes. Keep these current when behavior changes; do not let them drift into aspirational fiction.

## Ground rules

1. **Do not fabricate.** No invented customer testimonials, usage statistics, integration availability, or capabilities the code does not implement. If the landing page says a feature is "planned," keep it that way until it ships.
2. **Legal copy is draft-only.** Anything under `app/privacy`, `app/terms`, `app/contact` is a structural placeholder, clearly banner-marked as pending review. Never remove that banner or present the text as final without the user explicitly confirming legal sign-off.
3. **Pricing is provisional.** Currency figures (`components/Interactive.tsx` → `Pricing`) are illustrative until the user approves real figures. Keep the "provisional" labeling intact.
4. **Workspace isolation is security-critical.** `apps/api/src/index.ts` scopes every workspace read/write to the authenticated user's own `WorkspaceMember` row. Do not add a route that reads workspace data without that membership check.
5. **Never commit secrets.** `.env.example` files hold empty placeholders only. Real `DATABASE_URL`, `SUPABASE_*`, and `DIRECT_URL` values stay in local `.env` files and the hosting provider's environment settings.
6. **Waitlist storage is Postgres, not SQLite.** The `/api/waitlist` route uses `@brand2flow/database` (Prisma → Supabase Postgres) with IP-based rate limiting and a unique-email constraint for dedupe. Do not reintroduce file-based storage.

## Before you open a PR

Run, in order, from the repo root:

```powershell
pnpm install --frozen-lockfile
pnpm generate
pnpm db:migrate
pnpm lint
pnpm typecheck
pnpm --filter @brand2flow/web test
pnpm build
```

The web test suite needs a reachable `DATABASE_URL` with migrations applied (CI provisions a throwaway Postgres service container; locally, point it at a dev database).

## Where things are documented

- Product scope and audience: `docs/PRODUCT.md`
- Architecture decisions (including Express vs. NestJS): `docs/ARCHITECTURE.md`
- What's next: `docs/ROADMAP.md`
- Current build/verification status: `docs/STATUS.md`
