# Product requirements

## What Brand2Flow is today

A pre-launch marketing site plus an authenticated workspace foundation:

- Public landing page (`apps/web/app/page.tsx`) describing the planned product, an illustrative five-stage demo (Plan → Create → Publish → Analyze → Automate), provisional pricing, and a launch waitlist form.
- Account creation, sign-in, and sign-out via Supabase Auth (`apps/web/src/main.tsx`).
- Authenticated workspace creation and listing, scoped per user, served by the Express API (`apps/api/src/index.ts`) and persisted through Prisma/Postgres.

## What is explicitly not built yet

- No social platform connections. The network ticker and "planned integrations" copy are intentional — do not claim live integrations.
- No content drafting, calendar, publishing queue, or analytics beyond the illustrative preview in `components/Product.tsx`.
- No billing. Pricing on the landing page is provisional and not wired to a payment provider.

## Target audience

Individual creators, small businesses, agencies managing multiple clients, and developers evaluating the planned API — as reflected in the "Solutions" section of the landing page. Do not add copy for audiences or use cases not already represented there without confirming with the user first.

## Non-negotiables

- Never present illustrative/demo content as real customer data, testimonials, or statistics.
- Keep "planned" vs. "available" distinctions visible in UI copy so visitors are not misled about what they can do today.
- Legal pages (`/privacy`, `/terms`, `/contact`) are drafts pending review — see `AGENTS.md`.
