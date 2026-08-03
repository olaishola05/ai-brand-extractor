# Brand System Builder

AI-powered app that guides users through a brand discovery interview and produces a downloadable brand system.

> **Signature:** From blank slate to brand system — in one session.

**Status:** Phase 2 landing + legal on `/` (entry flows land in later phases).  
**PRD:** `brand-system-builder-prd-v2.md`  
**Plan:** `plans/brand-system-builder.md`  
**Design:** `resources/design/brand-system-builder.md`  
**Tasks:** `task.md`

## Stack

- Next.js (App Router) + TypeScript + Tailwind
- Vitest (unit / foundation tests)
- Prisma + Postgres (local or Neon — standard `DATABASE_URL`, no vendor lock-in)
- See `CONTEXT.md` for auth, payments, AI, and other services

## Local development

### Prerequisites

- Node.js 20+ (LTS recommended)
- Postgres running locally (native or your own Docker container)
- npm

### Setup (quick path)

1. Ensure **local Postgres is running** (your install or container).
2. Copy env and set `DATABASE_URL`.
3. Apply migrations.
4. Start the app.
5. Hit the health endpoint.

```bash
# 1–2. Dependencies + env
npm install
cp .env.example .env
# Edit .env — at minimum:
# DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/brand_system_builder"

# 3. Schema
npx prisma migrate deploy
# Active schema work: npx prisma migrate dev

# 4. Dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the **marketing landing**.

| Path | What |
| --- | --- |
| `/` | Full landing (hero → FAQ) |
| `/privacy`, `/terms`, `/refund` | Draft legal pages |
| `/api/health` | Health JSON |
| `/free/start`, `/signup` | CTAs point here (pages in later phases) |

**Health smoke** (app up; DB `up` if `DATABASE_URL` works, else `skipped`/`down`):

```bash
curl -s http://localhost:3000/api/health | jq .
# → { "status": "ok", "service": "brand-system-builder", "database": "up"|"skipped"|"down", ... }
```

### Database notes

- **Local:** Use Postgres you already run (native install or your own Docker container). The app only needs `DATABASE_URL`. There is **no** required project `docker-compose.yml`.
- **Production:** Point `DATABASE_URL` at any standard Postgres host (Neon recommended). Prisma stays portable — no Supabase or other app-layer lock-in.
- **Secrets matrix:** Full key list lives in `.env.example` and `src/lib/env-keys.ts` (names only; never commit real values).

### Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Next.js dev server (Turbopack) |
| `npm run build` | Production build |
| `npm start` | Serve production build |
| `npm test` | Vitest (all tests) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript (`tsc --noEmit`) |
| `npx prisma generate` | Generate Prisma Client |
| `npx prisma migrate deploy` | Apply migrations to `DATABASE_URL` |
| `npx prisma validate` | Validate schema |

Target a single test file while implementing:

```bash
npx vitest run tests/scaffold.test.ts
npx vitest run tests/env-keys.test.ts
npx vitest run tests/health.test.ts
npx vitest run tests/resource-stubs.test.ts
npx vitest run tests/landing-integration.test.tsx
```

## Project layout (high level)

```
src/app/             # Next.js App Router
src/components/      # UI components
src/lib/             # Shared app utilities
resources/           # Design, templates, prompts, copy, email stubs
plans/               # Multi-phase implementation plan
tests/               # Vitest suites (outside src)
```

### Path alias

`@/*` maps to `src/*` (TypeScript + Vitest + Next).

```ts
import { SITE_NAME } from "@/lib/site";
```

## Workflow

Follow `WORKFLOW.md` and `AGENTS.md`: plan → atomic tasks → TDD per task. Do not implement features straight from the PRD.
