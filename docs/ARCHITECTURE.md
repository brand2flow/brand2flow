# Architecture

## Services

- **`apps/web`** — Next.js (App Router). Server-renders the marketing site, serves the `/workspaces` SPA shell as a client-only dynamic import, and hosts the `/api/waitlist` route handler.
- **`apps/api`** — Express. The authenticated workspace API.
- **`packages/database`** — Prisma schema + generated client, shared by both apps that touch Postgres.
- **Supabase** — Auth (email/password) and the managed Postgres instance. Row-Level Security is enabled on every application table; only the server-side database role (used by Prisma) can read them, so a leaked anon/publishable key cannot read workspace or waitlist data directly.

## Why Express instead of NestJS

The API surface is intentionally small: three routes (`GET /health`, `GET/POST /api/workspaces`, `GET /api/workspaces/:id`) plus one shared auth middleware. That scope doesn't need NestJS's dependency-injection container, module system, or decorator-based routing — those add build complexity (reflect-metadata, decorators, a DI graph) without a payoff at this size. Express plus `zod` for input/env validation gives the same correctness guarantees (typed env, validated bodies, typed route params) with a flatter, more auditable file.

Revisit this decision if any of the following happen:
- The API grows past roughly a dozen routes or gains distinct bounded contexts (billing, publishing, social adapters) that would benefit from NestJS modules.
- The team wants enforced architectural conventions (guards, interceptors, pipes) across multiple contributors.
- Background job processing or WebSocket/event-driven features are added, where Nest's ecosystem (e.g. `@nestjs/bull`, `@nestjs/websockets`) would save real integration work.

Until then, Express is the right-sized choice — it matches the "three routes and a health check" reality of the service today.

## Data flow: authenticated request

1. Browser calls the Express API with `Authorization: Bearer <supabase-access-token>`.
2. The `workspaces` router middleware calls `supabase.auth.getUser(token)` to verify the token server-side and resolve the user ID. A 5xx from Supabase itself (not an invalid token) returns 503, not 401, so clients can distinguish "sign in again" from "try again shortly."
3. Every subsequent query filters by that resolved `userId` — there is no code path that reads a workspace without checking `WorkspaceMember` for the caller. `GET /api/workspaces/:id` returns 404 (not 403) for a workspace that exists but isn't the caller's, avoiding existence leakage.
4. Postgres RLS is enabled on `Workspace`, `WorkspaceMember`, and `WaitlistSignup` as a second layer: even if a browser-exposed Supabase key were used directly against the database, these tables are not readable by it. Only the server-role connection string (`DATABASE_URL`, used by Prisma) can read them.

## Waitlist storage

`apps/web/app/api/waitlist/route.ts` uses the shared Prisma client against the same Supabase Postgres database (table `WaitlistSignup`):
- Origin check rejects cross-origin POSTs.
- Email format + length validated server-side.
- IP-based rate limit (5 submissions / 10 minutes per IP, counted via a DB query so it holds across serverless instances) returns 429 once exceeded.
- A unique constraint on `email` provides dedupe; a conflicting insert is treated as success (idempotent) rather than an error, so resubmitting an email you already used doesn't look like a failure to the visitor.

This replaces the previous local-SQLite-file implementation, which did not survive serverless/multi-instance deployment without a shared volume.
