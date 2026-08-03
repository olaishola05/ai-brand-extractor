# Active Task Tracker

**Project:** Brand System Builder  
**Last updated:** August 2026  
**Branch:** `feature/phase-2-landing-legal` (from `dev`)

---

## Phase status

| Phase | Status | Notes |
| --- | --- | --- |
| Phase 1 foundation | **Done** | Merged to `dev` via PR #1 |
| Atomic tasks for Phase 2 | **Done** | 2.1–2.8 + polish 2.9–2.14 |
| Phase 2 implementation | **Done** | Ready to PR into `dev` |
| Phase 3+ | Not started | After Phase 2 merge |

---

## Current focus

**Phase 2:** Landing page + legal shells — **complete** (incl. polish)  
**Source:** `plans/brand-system-builder.md` — Phase 2  
**Branch:** `feature/phase-2-landing-legal`

**Next:** Commit / phase4 sign-off / PR → `dev`, then `/agent-plan` Phase 3

---

## Phase 2 acceptance criteria (from plan)

- [x] Landing matches design system (typography, colors, marketing mode)
- [x] Free and paid CTAs navigate to the correct entry routes
- [x] Pricing clearly shows free tier vs $49 one-time (USD list price)
- [x] Social proof section (founder story + testimonial/logo templates)
- [x] Closing CTA band after FAQ
- [x] Footer links to privacy, terms, refund, contact (social when live)
- [x] Legal pages render at `/privacy`, `/terms`, `/refund`
- [x] Cookie consent present on marketing pages
- [x] Page is responsive (incl. mobile) and meets basic performance expectations from PRD

---

## Phase 2 tasks (ordered) — **proposed**

### 2.1 — Landing content module — **Done**

- **What:** Centralize marketing copy/constants in `src/lib/` or `src/content/` (signature, problem points, how-it-works steps, free vs paid doc lists, who-it’s-for, pricing bullets, FAQ Q&As, contact mailto). Price list **$49 USD** / free tier labels. Voice from `resources/copy/voice.md` (no em dashes).
- **Tests:** Assert key strings (signature, “Try it free”, “$49”, free 3 docs / paid 8 docs) and route targets `/free/start`, `/signup`.
- **Files:** `src/content/landing.ts`, `tests/landing-content.test.ts`
- **Covers:** Pricing clarity (data), CTA destinations (data)
- **Done notes:** FREE/PAID CTAs, 3 vs 8 docs, 7 FAQ items, contact mailto placeholder

### 2.2 — Hero + problem + how-it-works sections — **Done**

- **What:** Marketing section components using design tokens (`font-display`, `text-navy`, `bg-primary`, surface). Hero: signature, support line, dual CTAs (`Link`), product preview placeholder. Problem: 3 pain points. How it works: 4 steps.
- **Tests:** RTL render: dual CTAs present with correct `href`s; section landmarks/headings.
- **Files:** `src/components/landing/{hero,problem,how-it-works}-section.tsx`, page wired, tests
- **Covers:** Design system marketing mode (partial); dual CTAs

### 2.3 — What you get + who it’s for + pricing — **Done**

- **What:** Free 3 docs vs paid 8 docs comparison; three audience cards; side-by-side pricing (free vs $49 one-time USD). No gateway picker; optional FAQ-style note later for NG local payment methods.
- **Tests:** RTL: free vs $49 visible; paid CTA still routes to `/signup`.
- **Files:** `what-you-get`, `who-for`, `pricing` sections + tests
- **Covers:** Pricing AC; what-you-get

### 2.4 — FAQ + assemble landing page — **Done**

- **What:** FAQ (6–8 items; accessible accordion or disclosure pattern). Compose full landing on `src/app/page.tsx` in PRD section order. Wire header anchors (`/#pricing`, etc.) if needed. Subtle motion only if cheap; respect `prefers-reduced-motion`.
- **Tests:** FAQ expands/shows answers; page includes all major section headings.
- **Files:** `faq-section.tsx`, full `page.tsx`, `tests/landing-faq.test.tsx`
- **Covers:** Landing complete assembly; design system

### 2.5 — Footer + contact polish — **Done**

- **What:** Ensure footer has privacy, terms, refund, **contact** (mailto from content module). Align header primary CTA with product voice.
- **Tests:** Footer links `href`s for `/privacy`, `/terms`, `/refund`, contact.
- **Files:** `site-footer.tsx`, `site-header.tsx`, marketing-shell test
- **Covers:** Footer links AC

### 2.6 — Legal page shell + three routes — **Done**

- **What:** Shared legal layout (title, last-updated, back to home). Pages `/privacy`, `/terms`, `/refund` with real-or-clearly-marked-**draft** copy (digital goods / one-time purchase; no card data stored; data retention high-level from PRD). Marketing shell already wraps via root layout.
- **Tests:** Integration/route or RTL: each page renders title; links from footer still valid.
- **Files:** `src/content/legal.ts`, `LegalPage`, three app routes, tests
- **Covers:** Legal routes AC

### 2.7 — Cookie consent banner (marketing) — **Done**

- **What:** Cookie consent banner on marketing layout (dismissible; localStorage or cookie preference). Wire **PostHog stub**: only init / load analytics after accept (or document “analytics deferred until consent”); use `NEXT_PUBLIC_POSTHOG_*` from env when present. No dark patterns; clear Accept / Decline (or essential-only).
- **Tests:** Banner renders; after accept, preference stored; after decline, no fake “accepted” state.
- **Files:** `cookie-consent.tsx`, `src/lib/analytics.ts`, marketing shell, tests + RTL cleanup in setup
- **Covers:** Cookie consent AC

### 2.8 — Landing + legal integration smoke — **Done**

- **What:** Integration-style tests: free CTA → `/free/start`, paid CTA → `/signup`, footer → three legal paths. Optional lightweight responsive class/smoke (not full browser matrix). README note: landing is live on `/`.
- **Tests:** Single focused suite (RTL + Link hrefs / navigation contracts).
- **Files:** `tests/landing-integration.test.tsx`, README tweak
- **Covers:** CTA routes, legal routes, responsive “basic” bar for V1

### 2.9 — Social proof + closing CTA + SEO content — **Done**

- **What:** `LANDING_SOCIAL_PROOF` (founder + testimonial slots + logos), `LANDING_CLOSING_CTA`, `LANDING_SEO`, `SOCIAL_LINKS`, pricing refund note.
- **Tests:** `tests/landing-content.test.ts`
- **Files:** `src/content/landing.ts`

### 2.10 — Social proof section UI — **Done**

- **What:** Founder story + template testimonial slots + logo empty state; placed before pricing.
- **Tests:** `tests/landing-social-proof.test.tsx`
- **Files:** `social-proof-section.tsx`, `page.tsx`

### 2.11 — Closing CTA section UI — **Done**

- **What:** Navy band after FAQ with dual full-width-on-mobile CTAs.
- **Tests:** `tests/landing-closing-cta.test.tsx`
- **Files:** `closing-cta-section.tsx`, `page.tsx`

### 2.12 — Footer social + pricing refund + SEO metadata — **Done**

- **What:** Live social links only when href set; refund note under pricing; absolute landing metadata/OG/twitter.
- **Tests:** marketing-shell + mid sections + content
- **Files:** footer, pricing, layout, page

### 2.13 — Mobile polish — **Done**

- **What:** Tighter padding, stacked CTAs, sticky header overflow, touch-friendly targets, truncated mobile header CTA with aria-label.
- **Files:** header, hero, sections

### 2.14 — Docs: screenshot / proof workflow — **Done**

- **What:** PRD section order + post-UI screenshot note; plan Phase 2 AC; CONTEXT follow-ups.
- **Files:** PRD, plan, CONTEXT, task.md

### Deferred / out of Phase 2

- Real PostHog dashboard events map → Phase 10
- Live `/free/start` and `/signup` pages → Phases 3–4 (links may 404 until then — correct)
- **Real product screenshots** → after interview/review UI; swap into hero preview
- **Real testimonials / logos** → fill content slots when permitted
- Shadcn full install wave → only if a component is needed for FAQ/accordion

---

## Acceptance → task map

| Criterion | Tasks |
| --- | --- |
| Design system marketing mode | 2.2, 2.3, 2.4 |
| Free/paid CTAs correct routes | 2.1, 2.2, 2.8, 2.11 |
| Pricing free vs $49 USD | 2.1, 2.3, 2.12 |
| Social proof / founder + templates | 2.9, 2.10 |
| Closing CTA | 2.11 |
| Footer privacy/terms/refund/contact | 2.5, 2.8, 2.12 |
| Legal pages render | 2.6, 2.8 |
| Cookie consent | 2.7 |
| Responsive / mobile | 2.4, 2.8, 2.13 |

---

## Complexity

**Medium** — mostly UI/content; cookie/analytics needs careful consent gating.

## External dependencies

- None required beyond existing stack
- PostHog keys optional in `.env` for real init later

---

## Completed recently

- [x] Phase 1 merged to `dev` (PR #1)
- [x] Branch `feature/phase-2-landing-legal` created
- [x] Phase 2 atomic task breakdown
- [x] Phase 2 tasks approved
- [x] **2.1** Landing content module
- [x] **2.2** Hero + problem + how-it-works
- [x] **2.3** What you get + who + pricing
- [x] **2.4** FAQ + full landing assembly
- [x] **2.5** Footer contact + header polish
- [x] **2.6** Legal pages (privacy, terms, refund drafts)
- [x] **2.7** Cookie consent + PostHog stub
- [x] **2.8** Landing integration smoke
- [x] **2.9–2.14** Polish: social proof, closing CTA, SEO, mobile, docs
- [x] **Phase 2 complete** (incl. polish)

## Blocked / waiting

- None (user: commit, phase4 sign-off, PR to `dev`)
