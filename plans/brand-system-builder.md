# Plan: Brand System Builder

> Source PRD: `brand-system-builder-prd-v2.md`  
> Design system: `resources/design/brand-system-builder.md`  
> Approved: July 2026 (phases as proposed, no merges)  
> Amended: July 2026 — P0/P1 gaps (templates, free tokens, currency, jobs, free→paid, legal, ops)

## Architectural decisions

Durable decisions that apply across all phases:

- **Product tiers**
  - Free: email only, no account, shorter interview, 3 documents + PDF, **one full interview generation per email**; section-level regen allowed in-session; no full restart after generation
  - Paid: BetterAuth account + $49 one-time full system, voice detection, 8 documents + PDF
  - Refresh: $19 one-time to regenerate an existing paid brand system

- **Auth**
  - Paid only via BetterAuth (email/password, verification, sessions, password reset)
  - Free tier never creates an account; identity is email + `FreeLead` id

- **Free-tier access security (P0)**
  - Do **not** treat bare `leadId` in URLs as proof of ownership (enumerable → data leak).
  - Issue **signed, expiring tokens** (magic-link style) for: resume interview, open review/download, abandonment follow-up links.
  - Token payload binds `leadId` + purpose; server verifies signature and expiry on free workbench/download routes.
  - After email capture, session cookie *or* token may keep the same browser on-flow; email links always use signed tokens.

- **Key models**
  - `FreeLead` — free tier lifecycle (email, onboarding, interview, docs, download, abandonment follow-up, `convertedToUserId`)
  - `User` — paid account (includes **country** for payment routing)
  - `AuthSession` — BetterAuth session tokens
  - `Purchase` — provider-agnostic payment record (`full` | `refresh`); fields include `provider`, `providerOrderId`, `amount`, `currency`, `status` (`pending` | `paid` | `failed` | `refunded`)
  - `Session` — paid brand-building run linked to a purchase
  - Free resume/download tokens may be signed JWTs/HMAC strings rather than a separate table if simpler; if stored, use single-use or rotating secrets

- **Session / lead status**
  - `onboarding` → `payment_pending` → `payment_complete` → `interview_in_progress` → `interview_complete` → `generating` → `review` → `download_ready` → `complete`
  - Free tier skips payment statuses; uses the same interview → generation → review → download arc on `FreeLead.status`
  - **Refunds:** `Purchase.status = refunded` → revoke paid re-download / block new refresh until resolved (support path); document refund policy for digital goods

- **Routes (app)**
  - `/` — landing
  - `/privacy`, `/terms`, `/refund` — legal (cookie consent on marketing layout)
  - `/free/start`, `/free/onboarding`, `/free/interview`, `/free/review`, `/free/download` — free flow (token-gated where needed)
  - `/free/resume?token=…` — magic resume from email
  - `/signup`, `/login`, `/verify-email` — paid auth
  - `/onboarding`, `/payment` — paid pre-interview
  - `/interview`, `/review`, `/download` — paid workbench
  - `/dashboard` — paid re-download and account summary
  - `/upsell` — post-download (tier-aware content)
  - Optional internal: `/admin` or scripted support actions behind secret (resend download, lookup lead) — minimal, not a full CRM

- **API**
  - Free: `POST /api/free/start`, `POST /api/free/onboarding`, free interview/generation/review/download routes keyed by **verified free token or secure cookie**, not public leadId alone
  - Paid onboarding/payment: `POST /api/onboarding`, `POST /api/payment/create-checkout`, `POST /api/payment/webhook/[provider]`
  - Interview: `GET/POST /api/interview/:sessionId/*` (paid); free equivalents under `/api/free/interview/...`
  - Generation, review, download as PRD §11 with free/paid split
  - Paid routes require BetterAuth session

- **Payments (ports & adapters — industry standard)**
  - **Pattern:** Hexagonal / ports-and-adapters. Product code never imports Lemon, Paystack, or Stripe SDKs directly.
  - **Port:** create checkout; verify + parse webhook; map provider events → domain outcomes (`paid` | `failed` | `refunded`). Optional later: refund, retrieve order.
  - **Domain service:** `PaymentService` — `Purchase` lifecycle + session unlock; no vendor SDKs.
  - **Adapters V1:** `LemonSqueezyAdapter`, `PaystackAdapter`. **Later:** `StripeAdapter`.
  - **Routing policy (locked):** rules first, not primary method picker
    - Primary signal: onboarding **country**
    - `NG` → Paystack; else/unknown → Lemon Squeezy
    - Escape hatch: “Try another payment option” → other V1 adapter once
    - Same rules for `full` and `refresh`
  - **Currency & pricing display (P0)**
    - Marketing and UI present **USD list prices**: full **$49**, refresh **$19**
    - **Lemon Squeezy:** charge in **USD** (MoR)
    - **Paystack:** charge a **fixed NGN amount** configured in env (e.g. `PAYSTACK_PRICE_FULL_NGN`, `PAYSTACK_PRICE_REFRESH_NGN`), reviewed periodically for FX — not silent live FX in app code unless explicitly added later
    - Every `Purchase` stores `amount` + `currency` actually charged (`USD` or `NGN`)
    - Checkout copy may note local-currency charge for NG users without changing global $49 positioning
  - **Idempotency:** unique `(provider, providerOrderId)`
  - **Webhooks:** `/api/payment/webhook/lemon_squeezy`, `/api/payment/webhook/paystack` (later `/stripe`)
  - **Catalog:** `full` | `refresh` → per-provider price IDs / NGN amounts via env

- **AI system (P0 content assets)**
  - Versioned in repo (not only in chat history):
    - `resources/templates/` — structure for all 8 brand docs + PDF summary outline
    - `resources/prompts/` — interview strategist prompt, generation prompt, voice-detection prompt, brand boundary rules
  - Generation **must** load templates + transcript + (paid) voice patterns
  - Boundary rules include: no em dashes, no placeholders like `[your name]`, specific not generic
  - **Interview:** stream AI responses (server-sent or equivalent) for UX and serverless timeout survival
  - **Document generation:** **async job** + status polling (`GET .../generation/.../status`); not one multi-minute blocking request for all docs
  - Retries: up to 3 with backoff per PRD; per-doc retry on partial failure
  - Rate limits: free per email; paid per user (PRD: interview max 30 req/user/hour as baseline)

- **Jobs / scheduling (P1)**
  - Use a durable scheduler for 24h free abandonment (e.g. **Vercel Cron** hitting a secured route, or Inngest/QStash if preferred at implement time)
  - Job selects FreeLeads eligible for follow-up, sends **one** email, sets `followUpSentAt`; idempotent

- **Free → paid conversion (P1)**
  - On paid signup/upgrade with same email as FreeLead: set `FreeLead.convertedToUserId`
  - Prefill paid onboarding from free onboarding where possible
  - **Handoff:** offer to continue with a **new full paid interview** (recommended V1 default for quality of 8 docs) while preserving free docs for download history; optionally import free interview notes as context priming for paid AI (implement if low-cost)
  - Do not force converters to re-enter email or lose free download access for the free ZIP already issued

- **Email (Resend) — transactional set**
  - Paid: email verification, password reset, payment confirmation, download link, refresh confirmation
  - Free: download link, abandonment resume (signed token), optional start confirmation
  - Templates live under `resources/email/` (copy + structure); implement with Resend in relevant phases

- **Legal & compliance (P1)**
  - Routes: privacy, terms, refund policy for digital one-time purchase
  - Cookie consent banner on marketing pages (PostHog)
  - No card data stored; PSPs hold payment data
  - GDPR: data deletion on request (process can be manual V1 if documented)

- **Observability & support (P2, seeded early)**
  - PostHog: product funnel (see Phase 10 event map)
  - Error tracking (e.g. **Sentry**) for API, webhooks, AI failures — wire in foundation or polish phase
  - Minimal support: resend download email; lookup FreeLead/User by email (admin secret or script)

- **Testing bar**
  - Vitest target-isolated tests per workflow
  - **Required:** payment router unit tests; adapter webhook signature fixtures (Lemon + Paystack)
  - Thin E2E optional for V1; contract tests for payment port preferred over full browser suite early

- **Third parties**
  - AI: Anthropic Claude (`claude-sonnet-4-6`)
  - Payments V1: Lemon Squeezy + Paystack; Stripe later
  - Email: Resend
  - Storage: Vercel Blob (30-day expiry)
  - Analytics: PostHog
  - Errors: Sentry (or equivalent)
  - Jobs: Vercel Cron and/or lightweight job provider
  - DB: Postgres (Docker local / Neon prod) via Prisma

- **Design & product copy**
  - UI: `resources/design/brand-system-builder.md`
  - Product marketing/UI voice: `resources/copy/voice.md` (app brand, not user brand systems)
  - Signature: *From blank slate to brand system — in one session.*
  - Marketing mode vs workbench mode
  - Mobile: landing fully responsive; interview/review **usable** on mobile, **optimized for desktop** (do not gold-plate mobile workbench in V1)

- **Documents**
  - Free: `brand-foundation`, `brand-voice-tone`, `brand-system-summary` (PDF)
  - Paid: full eight markdown docs + PDF summary
  - Template sources: `resources/templates/`

---

## Phase 1: Project foundation + design tokens + content stubs

**User stories**
- As a developer, I can run a Next.js app with the project stack so later features have a place to land.
- As a designer-implementer, the brand tokens and fonts from the locked design system are available app-wide.
- As a builder, env matrix, Prisma models, and template/prompt placeholders exist before feature work.

### What to build

Scaffold the application (Next.js + TypeScript + Tailwind + Shadcn), Docker Postgres + Prisma (core models including Purchase currency/provider fields, FreeLead conversion fields), `.env.example` for all keys (both PSPs, Resend, Blob, PostHog, Sentry, Anthropic, auth), design tokens (Fraunces + Plus Jakarta Sans), base layout shell. Ensure `resources/templates/`, `resources/prompts/`, `resources/email/`, and `resources/copy/voice.md` are present (stubs acceptable if full founder templates land before Phase 7). Optional: Sentry stub init.

### Acceptance criteria

- [ ] App starts locally with documented env vars and Docker Postgres
- [ ] `.env.example` lists all required secrets/config including Lemon, Paystack NGN prices, dual webhooks
- [ ] Prisma schema includes FreeLead, User, AuthSession, Purchase, Session with provider-agnostic payment fields
- [ ] Design tokens (primary purple, navy, fonts) applied globally
- [ ] Base layout shell renders without errors
- [ ] Resource stubs exist: templates, prompts, email list, product voice
- [ ] Targeted foundation tests pass (e.g. health/config smoke)

---

## Phase 2: Landing page + legal shells

**User stories**
- As a visitor, I understand the problem, free vs paid value, and price before starting.
- As a visitor, I can choose “Try it free” or “Get the full system, $49”.
- As a visitor, I can read privacy, terms, and refund policy before paying.

### What to build

Marketing landing page per design system and PRD FR-01: hero with signature statement, problem, how it works, what you get (3 vs 8 docs), who it is for, **social proof** (founder story + testimonial/logo slots), pricing side by side, FAQ, **closing CTA**, footer. Dual CTAs to free and paid entry. **Legal routes** `/privacy`, `/terms`, `/refund` with real (or clearly marked draft) copy. Cookie consent banner wired for PostHog on marketing layout. Pricing shows **$49 USD** globally; FAQ may mention local payment methods for NG without a gateway picker. Landing SEO/OG metadata. Mobile-optimized marketing layout.

**Deferred assets (not blocking Phase 2):** Real product screenshots replace the animated hero preview after interview/review UI exists (team captures from the running app). Real testimonials/logos fill content slots when available; no fabricated social proof.

### Acceptance criteria

- [ ] Landing matches design system (typography, colors, marketing mode)
- [ ] Free and paid CTAs navigate to the correct entry routes
- [ ] Pricing clearly shows free tier vs $49 one-time (USD list price)
- [ ] Social proof section present (founder story; testimonial/logo templates)
- [ ] Closing CTA band after FAQ
- [ ] Footer links to privacy, terms, refund, contact (social when live)
- [ ] Legal pages render at `/privacy`, `/terms`, `/refund`
- [ ] Cookie consent present on marketing pages
- [ ] Page is responsive (including mobile) and meets basic performance expectations from PRD

---

## Phase 3: Free tier start + onboarding

**User stories**
- As a free user, I enter only my email (no password/account) and start.
- As a free user, I answer two short context questions before the interview.
- As a free user, my session cannot be hijacked via a guessable lead id.

### What to build

End-to-end free entry: capture email → create `FreeLead` → issue secure browser session and/or signed token → onboarding form (role, audience) → store onboarding data → advance toward interview. Enforce one active free journey per email. Resume path uses **signed tokens**, not bare leadId.

### Acceptance criteria

- [ ] `POST /api/free/start` creates or resumes a FreeLead by email
- [ ] Free workbench routes reject unauthenticated access without valid token/session
- [ ] Onboarding form collects “what do you do” and “who do you serve”
- [ ] Onboarding data persists on FreeLead
- [ ] User is routed to free interview entry after onboarding
- [ ] No BetterAuth account is created on free path
- [ ] Targeted API/UI tests cover start + onboarding happy path and token rejection

---

## Phase 4: Paid signup, onboarding, payment (provider port)

**User stories**
- As a paid prospect, I create a verified account, answer five context questions, and pay $49.
- As a buyer, I can complete payment through a supported V1 provider (Lemon Squeezy or Paystack) without the rest of the product caring which one I used.
- As a buyer, I see a simple “Pay $49” flow; the system routes me to the right provider from my country, with an optional fallback if checkout fails for me.
- As the system, I only unlock the full interview after a verified, idempotent “payment paid” domain event.
- As a future maintainer, I can add Stripe (or another PSP) by implementing one adapter + config, without rewriting unlock or interview logic.

### What to build

Paid auth with BetterAuth, email verification, five-question onboarding (including **country** for payment routing), and **payment via a ports-and-adapters design**:

1. **Payment port** — small stable interface (create checkout, verify/parse webhook, map to domain status).
2. **PaymentService (domain)** — owns `Purchase` lifecycle and session unlock (`payment_complete`); no vendor SDKs.
3. **V1 adapters** — Lemon Squeezy and Paystack, each with signature verification and event mapping.
4. **Payment router** — **country-based rules** (NG → Paystack; else → Lemon Squeezy); supports one-shot **fallback** to the other provider when the user uses “Try another payment option”. No primary multi-gateway picker in V1.
5. **Checkout + webhooks** — `create-checkout` accepts product `type: full` (and optional `preferAlternateProvider` for fallback); webhooks land on `/api/payment/webhook/[provider]` and converge on the same paid handler.

Login and password reset for returning users. Stripe is out of V1 scope but the port must not assume only two providers.

### Acceptance criteria

- [ ] Signup, email verification, login, and password reset work
- [ ] Onboarding stores name, role, audience, buildingFor, challenge, and **country**
- [ ] Payment port interface exists; product/unlock code depends only on the port + PaymentService
- [ ] Lemon Squeezy and Paystack adapters both implement the port
- [ ] Router defaults: NG → Paystack; non-NG/unknown → Lemon Squeezy
- [ ] Primary checkout UI is a single pay CTA (no vendor-name method picker as main UX)
- [ ] Fallback control can re-route one attempt to the other V1 provider
- [ ] Checkout can complete a $49 `full` purchase through each V1 provider (via rules + fallback)
- [ ] Lemon charges/records **USD**; Paystack charges/records configured **NGN** amounts; Purchase stores amount + currency
- [ ] Webhooks verify signatures per provider; invalid signatures are rejected
- [ ] Paid webhook is idempotent on `(provider, providerOrderId)` and unlocks interview once
- [ ] `Purchase` stores provider-agnostic fields (`provider`, `providerOrderId`, `type`, `amount`, `currency`, `status`)
- [ ] Unit tests cover payment router rules and at least one webhook signature fixture per V1 adapter
- [ ] Failed payment can be retried without corrupt session state
- [ ] Unauthenticated users cannot access paid interview routes
- [ ] Free→paid same email sets `convertedToUserId` / prefill path is defined (may complete handoff UX in Phase 10)
- [ ] Adding a new provider requires a new adapter + config/routing only (documented in code structure or brief ADR comment)

---

## Phase 5: Free tier guided interview (2 inputs)

**User stories**
- As a free user, I complete a conversational interview for brand foundation and voice/tone.
- As a free user, if I leave, I can resume without losing progress.

### What to build

Workbench interview UI (design system workbench mode) for free tier: AI asks one question at a time for two inputs only; progress indicator; autosave; vague-answer follow-ups; section summary/confirm; no voice-sample sub-flow. Free access via secure token/session. **Stream** AI replies. Prompts loaded from `resources/prompts/`.

### Acceptance criteria

- [ ] Conversation covers brand-foundation and voice-tone only
- [ ] Progress shows which of the two inputs is active
- [ ] Answers autosave; resume via signed token restores thread and progress
- [ ] AI replies stream to the client
- [ ] AI behaviour follows strategist rules (one question at a time, max follow-ups)
- [ ] Completing interview moves FreeLead toward generation
- [ ] One full free interview attempt per email enforced (section regen later in review only)

---

## Phase 6: Paid guided interview + voice detection

**User stories**
- As a paid user, I complete a full interview across seven brand inputs.
- As a paid user, I paste writing samples so voice/tone is personalized.

### What to build

Full paid interview workbench: seven inputs with progress rail; same conversational engine as free with paid depth and streaming; voice detection sub-flow within brand voice/tone (2–3 samples → patterns → user confirm via `resources/prompts/`); autosave and resume for authenticated Session. Desktop-optimized, mobile usable.

### Acceptance criteria

- [ ] Progress covers all seven brand inputs
- [ ] Voice samples endpoint extracts and stores voice patterns
- [ ] User can confirm/edit patterns before continuing
- [ ] Free voice-detection path is not available without payment
- [ ] Interview complete unlocks generation for paid Session
- [ ] Autosave and resume work after refresh/login
- [ ] AI replies stream to the client

---

## Phase 7: Document generation

**User stories**
- As a free user, after interview I get three generated documents.
- As a paid user, after interview I get eight documents generated in parallel with progress status.

### What to build

Generation stage: trigger after interview complete as an **async job**; progress UI polls per-document status; free generates 3, paid generates 8; prompts + **templates from `resources/templates/`**; interview transcript + voice patterns (paid); retry individual failed docs; status moves to review when done. Enforce free one-shot full generation per email.

### Acceptance criteria

- [ ] Free generates exactly the three free documents (+ summary artifact as specified)
- [ ] Paid generates all eight document keys
- [ ] Generation is async with status polling (not a single blocking multi-doc request)
- [ ] Templates and generation prompts are loaded from versioned resources
- [ ] Progress UI reflects per-doc status
- [ ] Generated content references specific interview details (no placeholders; boundary rules applied)
- [ ] Failed doc can be retried without regenerating everything
- [ ] Generation respects PRD time/retry expectations as far as testable

---

## Phase 8: Review, section regen, approve

**User stories**
- As a user, I review each document, edit inline, or regenerate a section with instructions.
- As a user, I must approve/accept documents before download unlocks.

### What to build

Tabbed review workbench for free (3) and paid (8): readable docs, section Edit / Regenerate / Approve, regenerate modal with user instruction, auto-save edits, approval progress, unlock download when all accepted.

### Acceptance criteria

- [ ] Tabs list the correct documents for the tier
- [ ] Inline edit persists
- [ ] Section regenerate rewrites only the targeted section
- [ ] Approval progress is visible
- [ ] Download remains locked until all docs approved/accepted
- [ ] Completing review sets download-ready status

---

## Phase 9: ZIP download + email delivery

**User stories**
- As a free user, I receive a ZIP (markdown + PDF) via download/email without logging in.
- As a paid user, I download the full ZIP and can re-download from my dashboard.

### What to build

Server-side ZIP packaging, PDF summary, upload to Vercel Blob with expiry, download endpoint, Resend emails from `resources/email/` copy. Free download/resume links use **signed tokens**. Paid dashboard re-download while purchase is `paid` (not `refunded`). Free has no persistent logged-in dashboard.

### Acceptance criteria

- [ ] Free ZIP contains 3 markdown files + PDF summary
- [ ] Paid ZIP contains 8 markdown files + PDF summary
- [ ] Download link emailed via Resend (free + paid)
- [ ] Free email links use signed expiring tokens
- [ ] Blob link expiry behaviour matches 30-day intent
- [ ] Paid dashboard shows re-download access for non-refunded purchases
- [ ] Free path does not require BetterAuth login for the download they just earned

---

## Phase 10: Abandonment recovery + post-download upsell + analytics + free→paid

**User stories**
- As a free user who abandoned after email, I get one follow-up email after 24 hours with a working resume link.
- As a free user who finished, I see a paid upgrade path that does not waste my email/context.
- As a paid user who finished, I see next-product upsells I can skip.
- As the founder, I can see basic funnel analytics mapped to PRD metrics.

### What to build

- **Scheduler job** (Vercel Cron or equivalent) for free abandonment: one email after 24h, `followUpSentAt`, signed resume token, idempotent
- Post-download upsell: free → $49 full system; paid → Content Repurposing + Carousel (interest/waitlist or informational CTAs per PRD); skip always available
- **Free→paid handoff:** same email links FreeLead (`convertedToUserId`), prefill onboarding, clear path into paid interview
- **PostHog event map** (minimum): `free_started`, `free_onboarding_completed`, `free_interview_completed`, `free_download`, `paid_signup`, `payment_completed`, `paid_interview_completed`, `paid_download`, `upsell_viewed`, `upsell_cta_clicked`, drop-off-friendly page views

### Acceptance criteria

- [ ] Cron/job path sends at most one follow-up per eligible FreeLead
- [ ] Follow-up resume link uses signed token and restores session
- [ ] Free upsell promotes $49 full system after download
- [ ] Free→paid conversion records `convertedToUserId` and prefills what it can
- [ ] Paid upsell presents next products with skip available (no dark patterns)
- [ ] Core funnel events fire in PostHog with names documented in plan or `resources/` note

---

## Phase 11: Refresh purchase ($19) + polish / beta gates

**User stories**
- As a paid user, I can pay $19 to refresh/regenerate my brand system.
- As a user, the product feels secure and ready for beta (rate limits, webhook verification, error handling).
- As the founder, I can perform minimal support actions if webhooks or emails fail.

### What to build

Refresh checkout as product type `refresh` ($19 USD list / Paystack NGN env amount) through the **same payment port** and routing rules; new or reset Session for regeneration; free-tier email rate limits and paid AI rate limits; harden webhook verification; plain-language errors; **Sentry** (if not already); refund status handling for re-download; minimal support tool/script (resend download, lookup by email); beta checklist against PRD non-functionals.

### Acceptance criteria

- [ ] Paid user can purchase refresh via the payment port and start a regeneration path
- [ ] Refresh is distinct from full purchase (`type: refresh`) and uses same router/currency rules
- [ ] Refresh works without a second payment architecture
- [ ] AI/interview endpoints enforce rate limits (per user or per email as PRD)
- [ ] All V1 provider webhooks reject invalid signatures
- [ ] Refunded purchases cannot re-download until policy says otherwise
- [ ] Critical user-facing errors are plain language with retry where appropriate
- [ ] Minimal support resend/lookup path exists (admin secret or documented script)
- [ ] Beta checklist for security and core funnel is documented and checked

---

## Phase order summary

| Phase | Title | Demoable outcome |
| --- | --- | --- |
| 1 | Foundation + tokens + content stubs | App boots; env/templates/prompts stubs |
| 2 | Landing + legal | Marketing + privacy/terms/refund + cookies |
| 3 | Free start + onboarding | Email → secure FreeLead → questions |
| 4 | Paid signup, onboarding, payment port | Account → $49 Lemon/Paystack → unlock |
| 5 | Free guided interview | 2-input streamed interview |
| 6 | Paid interview + voice detection | 7 inputs + samples |
| 7 | Document generation | Async 3 or 8 docs from templates |
| 8 | Review + approve | Edit/regen/approve unlocks download |
| 9 | ZIP + email download | Tokenized free links; paid re-download |
| 10 | Abandonment, upsell, analytics, free→paid | Cron + conversion + PostHog map |
| 11 | Refresh + polish + support | $19 refresh + beta hardening |

## Explicitly out of V1 (unchanged)

Multiple brand profiles, teams, subscriptions, white-label, mobile apps, Stripe as required provider, full admin CRM, primary multi-gateway method picker, Content Repurposing / Carousel as full products (upsell interest only).

## Next workflow step

1. Run **`/agent-plan`** on **Phase 1** to produce atomic tasks in `task.md`
2. Implement tasks with **`/agent-code`** (TDD, target-isolated tests)
3. User runs local `./hooks/pre-commit` and phase quality gates
