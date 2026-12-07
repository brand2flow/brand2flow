# Project status

Last verified: 2026-12-07.

## Verified this pass

- `pnpm install` — resolves cleanly; lockfile updated for the web app's new `@brand2flow/database` dependency.
- `pnpm generate` — Prisma client generates cleanly, including the new `WaitlistSignup` model.
- `pnpm lint` — clean, no errors.
- `pnpm typecheck` — clean across `apps/api` and `apps/web`.
- `pnpm db:migrate` — both migrations (`workspace_foundation`, `waitlist_signups`) applied cleanly against a throwaway Postgres 16 container.
- `pnpm --filter @brand2flow/web test` — 2/2 tests pass against that database: waitlist validation/origin-check/dedupe, and the new IP rate limit (5 allowed, 6th rejected with 429).
- `pnpm build` — both apps build. `/privacy`, `/terms`, `/contact` prerender as static routes alongside the existing marketing page.
- Landing page reviewed live (local dev build) at desktop (1440×900) and mobile (375×812) widths: hero, pricing (USD/INR toggle, verified computed INR amounts), nav (desktop mega-menu + mobile menu, now including Company/Privacy/Terms/Contact), and footer (now 5 columns, includes Legal). Screenshots sent to the user.
- Security/credential audit: no secrets, API keys, or connection strings committed anywhere in the repo; every `.env.example` ships empty placeholders. See `docs/ARCHITECTURE.md` for the auth/RLS verification notes (bearer-token verification, per-user membership scoping, 404-not-403 on foreign workspaces, RLS enabled on every app table).

## Not verified this pass (needs the user or a later session)

- **Live registration/login against a real Supabase project.** This pass confirmed the auth code path by reading it end to end (Supabase `getUser` verification, per-user membership scoping, RLS) and by running the automated test suite — not by signing up a real account against a live Supabase project, which needs real Supabase credentials this environment doesn't have.
- **The deployed `brand2flow.vercel.app` site** was not live-diffed against these changes; this pass worked from the repository and a local build. After deploy, re-check the Vercel project has `DATABASE_URL` set as a server-only env var (never `NEXT_PUBLIC_`), or the waitlist route will 503.
- **Legal page content** is intentionally a structural draft (see the on-page banners) — it still needs an actual legal review before publishing as final.
- **Pricing figures** (USD base prices and the INR conversion rate) are placeholders — confirm real figures before removing the "provisional" labeling.

## Open follow-ups worth a future session

- Wire the Vercel project's `DATABASE_URL` and confirm the waitlist table is reachable in production (needs real Supabase credentials — out of scope here).
- Decide on a real USD↔INR rate source (static vs. live) before removing the "provisional" label.
- Legal review of `/privacy` and `/terms` drafts.
