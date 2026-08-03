# Project Context: Brand System Builder

**Repo folder:** `ai-brand-extractor`  
**Product name:** Brand System Builder  
**Status:** Phase 2 polish on branch — landing + legal + social proof/closing CTA/mobile; next ship PR then Phase 3  
**Last updated:** August 2026

---

## What this product is

AI-powered web app that guides users through a brand discovery interview and produces a downloadable brand system in under 90 minutes.

- **Free tier:** email only → shorter interview → 3 docs + PDF (no account, no voice detection); secure signed tokens for resume/download
- **Paid tier:** BetterAuth account + $49 USD list (Lemon Squeezy and/or Paystack via payment port) → full interview + voice detection → 8 docs + PDF
- **Refresh:** $19 USD list to regenerate an existing paid system

Output is AI-ready markdown for Claude, Cursor, Copilot, and similar tools.

**PRD:** `brand-system-builder-prd-v2.md`  
**Plan:** `plans/brand-system-builder.md`  
**Design system:** `resources/design/brand-system-builder.md`  
**Active tasks:** `task.md`

---

## Signature (locked)

- **Statement:** From blank slate to brand system — in one session.
- **Experience:** Hybrid of landing promise visual → guided session → review reveal
- **Aesthetic:** Editorial product craft (Vercel-calm marketing + Linear-focus workbench)
- **Color:** Primary purple `#392467`, navy `#0F172A`, white, soft neutrals
- **Type:** Fraunces (display) + Plus Jakarta Sans (UI/body)

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Frontend | Next.js 15 + TypeScript, Tailwind 4, Shadcn UI (later) |
| Auth | BetterAuth (paid); free = email + signed tokens |
| DB local | PostgreSQL via Docker |
| DB prod | Neon |
| ORM | Prisma 6 (`prisma/schema.prisma`, client `@/lib/db`) |
| AI | Anthropic Claude (`claude-sonnet-4-6`); stream interview; async generation |
| Payments | Port + adapters: Lemon Squeezy + Paystack (V1); Stripe later |
| Payment routing | NG → Paystack (NGN env prices); else → Lemon (USD); fallback link |
| Email | Resend |
| Storage | Vercel Blob |
| Analytics | PostHog |
| Errors | Sentry (or equivalent) |
| Jobs | Vercel Cron (or Inngest/QStash) for 24h abandonment |
| Hosting | Vercel |

---

## Conventions

- **Language:** TypeScript
- **Style:** Tailwind + `resources/design/brand-system-builder.md`
- **Copy:** `resources/copy/voice.md`
- **Templates/prompts:** `resources/templates/`, `resources/prompts/`
- **Testing:** Vitest; payment router + webhook fixture tests required for Phase 4
- **Git:** Conventional Commits
- **Workflow:** `WORKFLOW.md` + `AGENTS.md` — no cowboy coding from PRD

---

## Architecture (planned)

- Ports-and-adapters for payments; domain `PaymentService` unlocks interview
- FreeLead vs User + Purchase + Session
- Free access via signed tokens (never bare leadId as sole auth)
- Async document generation + status polling
- Free→paid: `convertedToUserId` + onboarding prefill

---

## Key decisions

| Date | Decision | Rationale |
| --- | --- | --- |
| July 2026 | PRD v2 accepted as product source of truth | Full free/paid scope defined |
| July 2026 | Design system locked | Editorial craft; purple; Fraunces + Plus Jakarta Sans |
| July 2026 | Payments: port + Lemon + Paystack; Stripe later | Geo limits on Stripe; plug-in adapters |
| July 2026 | Routing: country rules + fallback, not primary picker | Simple $49 UX; NG→Paystack; else→Lemon |
| July 2026 | Currency: USD list; Lemon USD; Paystack fixed NGN env | Clear money rules; store amount+currency |
| July 2026 | Free tier signed tokens | Prevent leadId enumeration |
| July 2026 | Templates/prompts in repo | Generation quality is the product |
| July 2026 | Templates converted to skeletons; founder fill in examples/ | Prevent personal brand leak into other users' docs |
| July 2026 | Async generation + streamed interview | Serverless timeouts + UX |
| July 2026 | Cron for abandonment; legal routes; free→paid handoff | P0/P1 ship readiness |
| July 2026 | Plan amended with P0/P1 gaps | See plan header |
| August 2026 | Landing social proof = founder + template slots; screenshots after UI | Honest pre-launch trust; no fake customers |

---

## Current phase

**Phase 2 landing + legal** complete on `feature/phase-2-landing-legal` (incl. polish). Ship PR → `dev`, then Phase 3 free onboarding.

### Done
- [x] PRD v2
- [x] Design system
- [x] Context + agent pointers
- [x] 11-phase plan + P0/P1 amendments
- [x] Resource stubs (templates, prompts, email, copy)
- [x] Phase 1 foundation (merged to `dev`)
- [x] Phase 2 landing, legal, cookie consent, social proof templates, mobile polish

### Next
1. Commit + phase4 sign-off + PR Phase 2 → `dev`
2. **`/agent-plan`** on Phase 3 free onboarding → `task.md`
3. Implement Phase 3+ with TDD

### Marketing asset follow-ups (not Phase 2 blockers)
- Capture **real product screenshots** after interview/review UI exists; swap into hero preview
- Fill **testimonial / logo** slots in `src/content/landing.ts` when real and permitted
- Set `SOCIAL_LINKS` hrefs when profiles are live

---

## Resources

| Resource | Path |
| --- | --- |
| PRD | `brand-system-builder-prd-v2.md` |
| Plan | `plans/brand-system-builder.md` |
| Design | `resources/design/brand-system-builder.md` |
| Templates | `resources/templates/` |
| Prompts | `resources/prompts/` |
| Email copy | `resources/email/` |
| Product voice | `resources/copy/voice.md` |
| Tasks | `task.md` |
