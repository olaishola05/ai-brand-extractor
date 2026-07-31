# Active Task Tracker

**Project:** Brand System Builder  
**Last updated:** July 2026  

---

## Phase status

| Phase | Status | Notes |
| --- | --- | --- |
| Inception / PRD | Done | `brand-system-builder-prd-v2.md` |
| Design system | Done | `resources/design/brand-system-builder.md` |
| PRD → multi-phase plan | Done | `plans/brand-system-builder.md` |
| Plan P0/P1 amendments | Done | Tokens, currency, jobs, legal, free→paid, templates, ops |
| Resource stubs + anti-leak skeletons | Done | `resources/templates/` skeletons; founder fill in `examples/` |
| Atomic tasks for Phase 1 | **Done** | 1.1–1.7 complete |
| Implementation | **Phase 1 done** | Ready for Phase 2 agent-plan |

---

## Current focus

**Phase 1:** Project foundation + design tokens + content stubs — **complete**  
**Source:** `plans/brand-system-builder.md` — Phase 1  

**Next:** `/agent-plan` on **Phase 2** (landing + legal shells), then implement

---

## Phase 1 acceptance criteria (from plan)

- [ ] App starts locally with documented env vars and local Postgres (`DATABASE_URL`)
- [ ] `.env.example` lists all required secrets/config including Lemon, Paystack NGN prices, dual webhooks
- [ ] Prisma schema includes FreeLead, User, AuthSession, Purchase, Session with provider-agnostic payment fields
- [ ] Design tokens (primary purple, navy, fonts) applied globally
- [ ] Base layout shell renders without errors
- [ ] Resource stubs exist: templates, prompts, email list, product voice
- [ ] Targeted foundation tests pass (e.g. health/config smoke)

---

## Phase 1 tasks (ordered) — **proposed**

### 1.1 — Scaffold Next.js app + Vitest — **Done**

- **What:** Create Next.js (App Router) + TypeScript + Tailwind app at repo root; add Vitest (+ React Testing Library as needed); scripts `dev`, `build`, `test`; minimal `README` local-run section (or root README if missing). Prefer stack from `CONTEXT.md` (Next 14+; read local Next docs under `node_modules` before non-standard APIs).
- **Tests:** Smoke that Vitest runs a trivial `true`/config test; package scripts present.
- **Files (approx):** `package.json`, `tsconfig.json`, `next.config.*`, `tailwind.config.*`, `postcss.config.*`, `vitest.config.*`, `app/` entry, `README.md`
- **Covers:** App starts locally (partial — no DB yet)
- **Done notes:** Next.js 15.5 + React 19 + Tailwind 4 + Vitest 3; app under `src/app/`; `@/*` → `src/*`; `tests/scaffold.test.ts` green; fonts still default Geist (product fonts in 1.4)

### 1.2 — Local DB config + `.env.example` — **Done**

- **What:** Comprehensive `.env.example` for: `DATABASE_URL` (points at **existing local Postgres** — user already runs Postgres, often via their own Docker container), BetterAuth secrets, Anthropic, Lemon Squeezy (keys + product/variant IDs), Paystack (keys + `PAYSTACK_PRICE_FULL_NGN` / `PAYSTACK_PRICE_REFRESH_NGN`), dual webhook secrets/paths, Resend, Vercel Blob, PostHog, Sentry, free-token signing secret, public app URL. README: set `DATABASE_URL` to local Postgres; prod uses a standard Postgres URL (Neon preferred; any Postgres host works — **no Supabase/app lock-in**). **Skip shipping `docker-compose.yml`** unless we later want an optional one-click for other contributors.
- **Tests:** Unit test that required env key names are listed in `.env.example` (string/file assert — no real secrets).
- **Files:** `.env.example`, README notes, `src/lib/env-keys.ts`, `tests/env-keys.test.ts`
- **Covers:** Documented env vars; `.env.example` AC; local DB via user’s existing Postgres
- **Done notes:** Canonical key list in `src/lib/env-keys.ts`; no `docker-compose.yml`; dual PSP + NGN prices documented

### 1.3 — Prisma schema + client (core models) — **Done**

- **What:** Init Prisma; schema for:
  - `FreeLead` — PRD fields + `convertedToUserId`, statuses aligned with free arc
  - `User` — email, name, auth fields BetterAuth will need, **`country`** for payment routing
  - `AuthSession` (or BetterAuth-compatible tables if scaffold requires — prefer PRD shape + note BetterAuth adapter in later phase)
  - `Purchase` — **provider-agnostic** (not Lemon-only): `provider`, `providerOrderId`, unique `(provider, providerOrderId)`, `type` (`full`|`refresh`), `amount`, `currency`, `status`
  - `Session` — paid run linked to `purchaseId` / `userId`, onboarding/interview/docs JSON fields, status enum arc
  - Initial migration + `prisma generate`
- **Tests:** Schema validates (`prisma validate` in test script or file presence + required field names asserted); optional unit test mapping payment field names.
- **Files:** `prisma/schema.prisma`, `prisma/migrations/20260731210000_init/`, `src/lib/db.ts`, `tests/prisma-schema.test.ts`
- **Covers:** Prisma models AC
- **Done notes:** Prisma **6.19** (pinned; Prisma 7 breaks classic `url` in schema). Client: `src/lib/db.ts`. Migrate when Postgres is up: `npx prisma migrate deploy`.

### 1.4 — Design tokens + fonts — **Done**

- **What:** Map locked design tokens into Tailwind/CSS variables: primary `#392467`, navy `#0F172A`, white, surface, muted, border, success, danger; load **Fraunces** + **Plus Jakarta Sans** (next/font or equivalent); export shared token constants if useful for tests.
- **Tests:** Token constant values match design system hex codes.
- **Files:** `src/app/globals.css`, `src/lib/design-tokens.ts`, `src/app/layout.tsx`, `tests/design-tokens.test.ts`
- **Covers:** Design tokens AC
- **Done notes:** Tailwind v4 `@theme` colors (`bg-primary`, `text-navy`, …); `font-display` / `font-sans`; Geist removed

### 1.5 — Base layout shell — **Done**

- **What:** Root layout applies fonts + tokens; minimal marketing shell (header placeholder with product name, main, footer with privacy/terms/refund link stubs as `#` or routes not yet built); home page renders shell without crash (placeholder content only — full landing is Phase 2).
- **Tests:** Component/render smoke for layout or home (RTL); optional Playwright not required.
- **Files:** `src/components/layout/{marketing-shell,site-header,site-footer}.tsx`, root layout/page, `tests/marketing-shell.test.tsx`
- **Covers:** Base layout shell AC
- **Done notes:** Legal hrefs `/privacy` `/terms` `/refund` (pages Phase 2); dual CTA stubs on home

### 1.6 — Health / config foundation smoke — **Done**

- **What:** `GET /api/health` (or `/api/healthz`) returns ok JSON; optional light DB ping when `DATABASE_URL` set; document in README: ensure local Postgres is up → copy `.env.example` → set `DATABASE_URL` → `npx prisma migrate` → `npm run dev`.
- **Tests:** Health route unit/integration test (mocked or node request to handler); confirm foundation suite is target-runnable: `npx vitest run path/to/...`
- **Files:** `src/lib/health.ts`, `src/app/api/health/route.ts`, `tests/health.test.ts`, README
- **Covers:** Targeted foundation tests AC; app starts with documented env
- **Done notes:** 200 ok / 503 degraded; DB `up` | `down` | `skipped`

### 1.7 — Resource stubs completeness check — **Done**

- **What:** Confirm (and fill only if missing) stubs: `resources/templates/*` skeletons + README, `resources/prompts/` README + **placeholder prompt files** listed in prompts README (`interview-strategist.md`, `voice-detection.md`, `document-generation.md`, `brand-boundaries.md`), `resources/email/README.md`, `resources/copy/voice.md`. Do **not** pull founder examples into generation paths.
- **Tests:** File-existence test for required resource paths (fail if a required stub is missing).
- **Files:** four prompt stubs, `src/lib/resource-paths.ts`, `tests/resource-stubs.test.ts`
- **Covers:** Resource stubs AC
- **Done notes:** Anti-leak asserts examples quarantine; generation templates at templates root

### Deferred from Phase 1 (optional plan items)

- **Sentry init** — defer to polish / Phase 11 unless trivial stub lands with 1.1
- **BetterAuth full wiring** — Phase 4 (schema must leave room / compatible tables in 1.3)
- **Shadcn component install wave** — install base `components.json` + button in 1.1 or 1.5 if needed; no full library pass
- **Landing page content** — Phase 2

---

## Acceptance → task map

| Criterion | Tasks |
| --- | --- |
| App starts + local Postgres via DATABASE_URL | 1.1, 1.2, 1.6 |
| `.env.example` complete | 1.2 |
| Prisma core models | 1.3 |
| Design tokens + fonts | 1.4 |
| Base layout shell | 1.5 |
| Resource stubs | 1.7 (templates already largely done) |
| Foundation tests | 1.2, 1.3, 1.4, 1.6, 1.7 |

---

## Complexity

**Medium** — greenfield scaffold + schema decisions (Purchase provider fields, BetterAuth table compatibility).

## External dependencies (user machine)

- Node.js LTS (already installed)
- Local Postgres already available (user-managed; often Dockerized by user — app only needs `DATABASE_URL`)
- Prod: any standard Postgres (Neon recommended in plan; portable Prisma URL — no Supabase requirement)
- No real PSP/AI keys required for Phase 1 unit tests (placeholders in `.env`)

---

## Completed recently

- [x] PRD, design, initial 11-phase plan
- [x] Payment port + routing policy locked
- [x] P0/P1 plan amendments applied
- [x] Resource stubs + template skeletons (anti-leak option 2)
- [x] CONTEXT / AGENTS / design docs
- [x] Phase 1 atomic task breakdown
- [x] **1.1** Scaffold Next.js + Vitest (`src/` + `@/*`)
- [x] **1.2** `.env.example` + env-keys test
- [x] **1.3** Prisma schema + client (provider-agnostic Purchase)
- [x] **1.4** Design tokens + Fraunces / Plus Jakarta Sans
- [x] **1.5** Base marketing layout shell
- [x] **1.6** `GET /api/health` + README smoke path
- [x] **1.7** Resource stubs + prompt placeholders + anti-leak checks
- [x] **Phase 1 complete**

## Blocked / waiting

- Apply migrations when local Postgres is reachable (`npx prisma migrate deploy`)
