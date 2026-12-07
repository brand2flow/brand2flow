# Brand2Flow

Next.js App Router frontend, Node.js and Express API, Supabase Auth, and PostgreSQL managed with Prisma. This foundation covers registration, email confirmation when enabled, sign-in, and workspace onboarding and access.

## Local setup

1. Use Node.js 24 and pnpm 11.25.0. Run `pnpm install --frozen-lockfile`.
2. Copy the three `.env.example` files in `apps/web`, `apps/api`, and `packages/database` to `.env` files alongside their examples.
3. In both app environments, set the same Supabase project URL and publishable key. Keep database URLs in the server and database environments. Never put them in a browser-exposed variable.
4. Set `DATABASE_URL` in the API, web, and database environments using the Supabase connection string for the server database role. Set `DIRECT_URL` in the database environment to a direct connection or Supabase's session pooler connection for migrations. For a dedicated local PostgreSQL instance, both values can use the same connection.
5. Enable the Supabase email provider and authorize `http://localhost:4001/workspaces` as an authentication redirect URL. Set the Supabase site URL to the frontend address for the environment.
6. Run `pnpm generate`, then `pnpm db:migrate` against the intended development database.
7. Run `pnpm dev`. Open [the frontend](http://localhost:4001) or check [API health](http://localhost:4000/health).

Run `pnpm lint`, `pnpm typecheck`, and `pnpm build` to verify a change. The checked-in GitHub Actions workflow runs these commands after dependency installation and Prisma client generation.

## Workspace access

The API verifies the Supabase bearer token, derives the user ID from it, and queries workspace memberships for every read. It creates the first owner membership in the same transaction as the workspace. A workspace unavailable to the current user returns 404. PostgreSQL row-level security denies direct browser access to the tables. The API connects with the server database role and is responsible for membership checks.

## Next milestone

Build drafts, media uploads, the calendar, and a publishing worker. Add a social adapter once the corresponding test account and permissions are available. The initial release does not connect to external social platforms.

## Marketing site and launch waitlist

Run `pnpm --filter @brand2flow/web dev` to preview the landing page on port 4001. The public page uses server-rendered sections, locally hosted Manrope and Inter fonts, and interactive React components for navigation, the product tour, provisional USD/INR pricing, and the waitlist form. Product previews use illustrative data. Prices and integrations are provisional. `/privacy`, `/terms`, and `/contact` are explicitly labeled drafts pending legal review — see `AGENTS.md`.

The waitlist endpoint (`apps/web/app/api/waitlist/route.ts`) stores deduplicated email addresses and sign-up timestamps in the same Supabase Postgres database as the workspace API, via the shared `@brand2flow/database` Prisma client. Set `DATABASE_URL` (server-only, never `NEXT_PUBLIC_`) in `apps/web`'s environment. It rejects cross-origin submissions, validates the email format, rate-limits to 5 submissions per IP per 10 minutes, and treats a duplicate email as a successful (idempotent) submission rather than an error. Set `SITE_URL` to the public HTTPS origin before building for production so sharing metadata and the sitemap resolve correctly.

Run `pnpm --filter @brand2flow/web test` to check waitlist validation, rate limiting, and persistence. This needs a reachable, migrated Postgres database (`DATABASE_URL`); CI provisions a throwaway Postgres service container for this. The account and workspace routes continue to use Supabase and the Express API.
