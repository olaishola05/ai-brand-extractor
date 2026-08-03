# Product Requirements Document
## Brand System Builder
**Version:** 2.0
**Author:** Oladipupo Ishola
**Status:** Draft
**Last Updated:** July 2026

---

## TABLE OF CONTENTS

1. Product Overview
2. Problem Statement
3. Target Users
4. Goals and Success Metrics
5. Version 1 Scope
6. User Flow
7. Functional Requirements
8. AI System Requirements
9. Technical Requirements
10. Data Models
11. API Endpoints
12. UI and UX Requirements
13. Non-Functional Requirements
14. Out of Scope (Version 2+)
15. Appendix

---

## 01. PRODUCT OVERVIEW

### What it is
Brand System Builder is an AI-powered web application that guides users through a structured brand discovery process and produces a downloadable brand system in under 90 minutes. The AI conducts a conversational interview, analyses user responses, and generates brand documents ready to use with any AI coding agent, content tool, or creative collaborator. The product runs on two tiers: a free tier that requires only an email and delivers a lighter, 3-document system, and a paid tier that runs a full interview with voice detection and delivers the complete 8-document system.

### The core value proposition
Most people building a personal brand or business brand do not know where to start. Brand agencies solve this but charge thousands. Brand courses solve it partially but require weeks. Brand System Builder solves it in one session for a fraction of the cost, with AI doing the heavy lifting and the user doing the quality check. The free tier lets someone experience real, specific output before paying anything, which builds trust before the upsell.

### The output

**Free tier** (email only, no account): user receives a lighter ZIP folder containing:
- brand-foundation.md
- brand-voice-tone.md (generic tone guidance, no voice detection)
- brand-system-summary.pdf

**Paid tier** ($49 one-time, full account): user receives the complete ZIP folder containing:
- brand-foundation.md
- brand-voice-tone.md (personalised using voice detection from writing samples)
- brand-assets.md
- platform-strategy.md
- content-pillars.md
- content-production-capacity.md
- workflow-and-tools.md
- feedback-and-improvement.md
- brand-system-summary.pdf (human-readable summary of all 8 documents)

These documents are AI-ready markdown files designed to be uploaded into Claude Projects, Claude Code, Cursor, GitHub Copilot, or any other AI agent as permanent brand context.

---

## 02. PROBLEM STATEMENT

### The gap
Creators, founders, solopreneurs, and developers who want to build a personal or business brand consistently hit the same three walls:

1. They do not know where to start or what a brand system even consists of
2. They know what they want to say but cannot articulate it in a structured, reusable way
3. They have no system so everything stays in their head and content is inconsistent

### Why existing solutions fail
- Brand agencies: effective but cost $2,000 to $20,000 and take weeks
- Brand courses: require significant time investment with no guaranteed output
- Generic templates: provide structure but no intelligence, no voice detection, no AI generation
- AI prompting ad hoc: produces inconsistent results because there is no system behind the prompts

### The opportunity
A guided AI-powered experience that takes a user from blank slate to complete brand system in one session, produces AI-ready output, and costs under $100, does not exist yet. This is that product.

---

## 03. TARGET USERS

### Primary users
**Personal brand builders**
Creators, educators, coaches, developers, and consultants building a brand around their name and expertise. They want to be visible, attract opportunities, and monetise what they know. They are comfortable with technology but not necessarily with brand strategy.

**Founders and solopreneurs**
People launching a business and needing a brand foundation before they start creating content or building products. They need clarity before execution.

**Developers and tech professionals**
Builders who understand the value of AI-ready output and want brand documents that plug directly into their development and content workflows.

### User persona
**Tunde, 26, Lagos**
A developer who has been freelancing for two years. He knows his craft but struggles to articulate his brand, attract the right clients, and create consistent content. He has heard about personal branding but every resource he finds either feels too vague or too expensive. He is comfortable with AI tools and would immediately understand the value of brand documents he can upload into Claude Code. He has 60 to 90 minutes on a weekend and $49 to spend on something that will save him weeks of confusion.

---

## 04. GOALS AND SUCCESS METRICS

### Product goals
- Deliver a complete, high-quality brand system in under 90 minutes
- Produce documents that feel personal and accurate, not generic
- Make the output immediately useful in AI tools and workflows
- Validate willingness to pay at $49 one-time purchase
- Use the free tier to build a qualified email list of prospects who have already experienced the product's value

### Version 1 success metrics, free tier (first 90 days)

| Metric | Target |
|---|---|
| Emails captured | 300 |
| Free interview completion rate | 60% or above |
| Free-to-paid conversion rate | 8% or above |
| Abandonment recovery rate (follow-up email) | 15% or above |

### Version 1 success metrics, paid tier (first 90 days)

| Metric | Target |
|---|---|
| Paying users | 50 |
| Session completion rate | 70% or above |
| Document download rate | 90% of paying users |
| User satisfaction (post-download survey) | 4 out of 5 or above |
| Refund rate | Below 5% |
| Average session duration | 60 to 90 minutes |

---

## 05. VERSION 1 SCOPE

### In scope, free tier
- Email capture before interview start (no password, no account)
- Shorter guided AI interview covering brand-foundation and voice-tone inputs only
- Generic tone guidance, no voice detection
- Generation of 3 documents: brand-foundation, voice-tone, brand-system-summary
- One-time generation limit per email, section-level regeneration only within that session
- Download delivered via email
- Abandonment follow-up email sent 24 hours after a partial session

### In scope, paid tier
- Lemon Squeezy payment integration ($49 one-time purchase)
- Full BetterAuth account creation
- Guided AI interview across all 7 brand inputs
- Voice detection from user-submitted writing samples
- AI document generation (8 markdown files)
- PDF summary report generation
- User review interface with section-level regeneration
- ZIP folder download
- $19 refresh fee for regenerating an existing brand system
- Post-download upsell page
- Basic analytics (completion rate, drop-off points, free-to-paid conversion)
- Email confirmation and download link delivery
- User dashboard for login and re-download access (paid tier only, free tier never logs in)

### Out of scope for Version 1
- Multiple brand profiles per user
- Team or collaboration features
- Content repurposing tool
- Carousel generator integration
- Subscription billing
- White label version
- Mobile app
- Integrations with third-party platforms (Notion, Canva, etc.)
- Social media scheduling
- Brand performance tracking

---

## 06. USER FLOW

Reference file: `brand-system-builder-user-flow.svg`

### Stage 1: Landing page
User arrives on the landing page. Sees the value proposition, how it works, who it is for, what they get, and the price. Two CTAs: "Try it free" and "Get the full system, $49".

### Stage 2: Onboarding, free tier
Two sequential steps:
1. Enter email only, no password, no account
2. Answer a shorter set of context questions

### Stage 2: Onboarding, paid tier
Three sequential steps:
1. Sign up with name and email, full BetterAuth account
2. Answer 5 context questions (role, industry, goals, audience, what they are building)
3. Payment via Lemon Squeezy at $49

### Stage 3: Guided AI interview
Free tier: a shorter conversational interview covering brand-foundation and voice-tone only, generic tone guidance, no voice detection sub-flow.

Paid tier: the full conversational interview across all 7 brand inputs. Each input has its own section in the interface. The AI asks questions, processes answers, asks follow-up questions when answers are vague, and moves forward when it has enough depth. Voice detection runs as a sub-flow within this stage where the user pastes writing samples.

### Stage 4: AI generation
Runs in the background after the interview is complete. Free tier generates 3 documents. Paid tier generates all 8 documents simultaneously. A progress screen shows generation status. Takes approximately 30 to 60 seconds.

### Stage 5: Review and edit
User reviews each generated document in a tabbed interface. For each section they can: approve it, edit it directly, or ask the AI to regenerate it with specific instructions. Section-level regeneration does not affect other sections. Applies to both tiers.

### Stage 6: Download
Free tier: user downloads a ZIP folder containing the 3 markdown files and the PDF summary, delivered via email, no login required.

Paid tier: user downloads a ZIP folder containing all 8 markdown files and the PDF summary. A download link is also sent to their email, and the files remain accessible from their account dashboard.

### Stage 6b: Abandonment recovery (free tier only)
If a free tier user enters their email but does not complete the interview, send one follow-up email 24 hours later inviting them to finish. No further follow-up after that; the email stays in the general marketing list.

### Stage 7: Post-download upsell
Free tier: presents the paid tier upgrade, full 8-document system with voice detection, $49 one-time.

Paid tier: a page presenting the next products, Content Repurposing Tool and Carousel Generator. One-time purchase options. Not a subscription prompt.

---

## 07. FUNCTIONAL REQUIREMENTS

### FR-01: Landing Page
- Display product name, tagline, and hero statement
- Explain the problem being solved in plain language
- Show what the user receives at each tier (free: 3 documents, paid: full 8-document system)
- Show how it works (3 to 4 step visual summary)
- Display social proof (testimonials when available, founder story at launch)
- Show pricing clearly: free tier and $49 one-time paid tier, side by side, what is included in each
- Two CTAs: "Try it free" and "Get the full system, $49"
- FAQ section addressing common objections
- Footer with privacy policy, terms of service, and contact

### FR-02: Authentication
- Applies to paid tier only. Free tier never creates an account, email only.
- BetterAuth handles all authentication logic
- Email and password sign up
- Email verification required before proceeding to payment
- Login for returning users to access their download again
- Password reset flow
- Session management using BetterAuth session tokens stored in your own database
- User data stored in your own Postgres database via Prisma, not a third-party service
- No per-user cost regardless of how many users sign up

### FR-03: Onboarding Questions

**Free tier**, presented as a single clean form after email capture:
1. What do you do? (free text, 1 to 2 sentences)
2. Who do you serve? (free text, 1 to 2 sentences)

**Paid tier**, the 5 context questions presented as a single clean form before payment:
1. What is your full name?
2. What do you do? (free text, 1 to 2 sentences)
3. Who do you serve? (free text, 1 to 2 sentences)
4. What are you building this brand for? (multiple choice: personal brand, business brand, both)
5. What is your biggest challenge right now? (multiple choice with free text option)

These answers are stored and used to prime the AI interview with relevant context.

### FR-04: Payment
- Applies to paid tier only. Free tier has no payment step.
- Lemon Squeezy Checkout integration
- $49 USD one-time payment for full system
- $19 USD one-time payment for refresh (regenerating an existing paid brand system)
- Payment confirmation email sent immediately
- Failed payment handled gracefully with retry option
- Webhook handling for payment confirmation before unlocking interview

### FR-05: Guided AI Interview
- Conversational interface, not a form, for both tiers
- AI asks questions one at a time, not all at once
- Free tier: progress indicator showing which of 2 inputs is active (brand-foundation, voice-tone)
- Paid tier: progress indicator showing which of the 7 inputs is active
- AI adapts follow-up questions based on previous answers
- AI flags when an answer is too vague and asks for more depth
- AI signals when it has enough for a section and moves forward
- User can go back and edit a previous section before generation
- Session is saved automatically every 30 seconds
- If user leaves and returns, session resumes from where they left off
- Free tier: one full interview attempt per email; section-level regeneration only, no full restart

**Voice detection sub-flow (paid tier only, within Input 2: Brand Voice and Tone):**
- User is prompted to paste 2 to 3 samples of their natural writing
- Acceptable sources: social media posts, emails, articles, messages
- AI analyses the samples for: sentence length patterns, vocabulary preferences, tone markers, communication style, recurring phrases
- AI pre-fills the voice and tone document with extracted patterns
- User can review and edit before confirming
- Free tier does not run this sub-flow; free tier voice-tone document uses generic tone guidance from the interview answers only

### FR-06: AI Document Generation
- Triggered automatically after interview completion
- Free tier: 3 documents generated (brand-foundation, voice-tone, brand-system-summary)
- Paid tier: all 8 documents generated in parallel
- Progress screen with status indicator for each document
- Generation must complete within 90 seconds
- If generation fails for any document, user is notified and can retry that document individually
- Generated content must reference specific details from the user's interview answers, not generic placeholders

### FR-07: Review Interface
- Tabbed layout showing all generated documents (3 for free tier, 8 for paid tier)
- Each document rendered in clean readable format
- Inline editing available for any section
- Regenerate button available at section level
- Regeneration prompt: user types specific instruction, AI rewrites that section only
- Approve button to confirm each document
- All documents must be approved or accepted before download is unlocked
- Auto-save on every edit

### FR-08: Download
- Free tier: ZIP file containing 3 markdown files and PDF summary, sent via email, no login required, no re-download page
- Paid tier: ZIP file containing all 8 markdown files and PDF summary
- ZIP generated server-side using archiver (Node.js)
- File uploaded to Vercel Blob with a 30 day expiry
- Download button available after review stage
- Download link also sent to user email via Resend
- Download link valid for 30 days
- Paid tier: user can re-download from their account dashboard at any time
- Files deleted from Vercel Blob automatically after 30 days

### FR-09: Post-Download Upsell
- Free tier: shown immediately after download, presents the paid tier upgrade (full 8-document system with voice detection, $49 one-time)
- Paid tier: shown immediately after download, presents two products, Content Repurposing Tool and Carousel Generator
- Clear description of each and how it connects to the brand system they just built
- One-time purchase pricing for each
- Skip option clearly available, no dark patterns

### FR-10: User Account (paid tier only)
- Simple account dashboard showing: name, email, purchase date, download link
- Option to re-download ZIP at any time
- Free tier never creates an account and has no dashboard

### FR-11: Free Tier Abandonment Recovery
- If a free tier user submits their email but does not complete the interview, trigger one follow-up email 24 hours later
- Email invites them to resume where they left off
- No further automated follow-up after this single email
- User remains in the general marketing list regardless of outcome

---

## 08. AI SYSTEM REQUIREMENTS

### AI model
- Use Claude claude-sonnet-4-6 via the Anthropic API for all AI interactions
- Model: claude-sonnet-4-6
- Max tokens per generation call: 4000
- Temperature: 0.7 for interview responses, 0.4 for document generation

### Interview AI behaviour
The AI must behave as a skilled brand strategist conducting a discovery session. Specific behaviour requirements:

**Tone:** Conversational, warm, direct, encouraging without being sycophantic

**Question handling:**
- Ask one question at a time
- Wait for a complete answer before asking the next question
- If answer is one sentence for a question that requires depth, respond with: "That is a good start. Can you tell me a bit more about [specific aspect]?"
- If answer contradicts something said earlier, gently flag it: "Earlier you mentioned X. How does that connect with what you just described?"
- Never ask more than 3 follow-up questions on the same point before moving forward

**Section transitions:**
- Summarise what was captured at the end of each input section
- Ask the user to confirm before moving to the next section
- Example: "Here is what I have captured for your Brand Foundation. Does this feel accurate? [summary]. If yes I will move to Brand Voice and Tone."

**Voice detection behaviour:**
- Acknowledge receipt of writing samples warmly
- Do not comment on the quality of the writing
- Extract patterns silently and present findings as observations not judgements
- Example: "From your writing I can see you tend to [observation]. Does that feel right?"

### Document generation requirements
Generated documents must:
- Reference specific details from the user's interview (names, industries, goals, examples they gave)
- Never use placeholder text like [your name] or [insert here]
- Match the voice patterns extracted during voice detection
- Follow the exact structure defined in the 8 document templates
- Avoid generic advice that could apply to any brand
- Not use em dashes anywhere in the output

### System prompt structure
The AI system prompt for document generation must include:
- The full interview transcript
- The extracted voice patterns from writing samples
- The 8 document templates as structural guides
- Instructions to write specifically not generically
- Brand boundary rules (no em dashes, no get-rich-quick language, etc.)

### Fallback handling
- If API call fails, retry up to 3 times with exponential backoff
- If all retries fail, notify user and offer to retry generation
- Partial generation failure: regenerate only the failed document, not all 8

---

## 09. TECHNICAL REQUIREMENTS

### Tech stack
| Layer | Technology | Reason |
|---|---|---|
| Frontend | Next.js 14 with TypeScript | App Router, server components, SSR |
| Styling | Tailwind CSS | Utility-first, fast to build |
| UI Components | Shadcn UI | Accessible, unstyled, composable |
| Authentication | BetterAuth | Open source, no vendor lock-in, no per-user cost, user data stays in your own database, integrates directly with Prisma |
| Database (local dev) | PostgreSQL via Docker | Dockerised local Postgres for development. Swap DATABASE_URL for production with zero code changes |
| Database (production) | Neon | Pure serverless Postgres, no abstractions, scale to zero, instant branching, works exactly like standard Postgres with Prisma |
| ORM | Prisma | Type-safe database access, works identically with Docker local and Neon production |
| AI | Anthropic Claude API (claude-sonnet-4-6) | Core product engine |
| Payments | Lemon Squeezy | Checkout, webhooks, one-time payments, supports Nigerian accounts unlike Stripe |
| File generation | markdown-pdf or Puppeteer | PDF generation from markdown |
| File packaging | archiver (Node.js) | ZIP folder creation |
| Email | Resend | Transactional email delivery |
| Hosting | Vercel | Zero config Next.js deployment |
| Storage | Vercel Blob | Native to Vercel ecosystem, simple API, no extra SDK, replaces Supabase Storage entirely |
| Analytics | Posthog | Product analytics, funnel tracking |

### Environment variables required
```
ANTHROPIC_API_KEY
DATABASE_URL
BETTER_AUTH_SECRET
BETTER_AUTH_URL
LEMON_SQUEEZY_API_KEY
LEMON_SQUEEZY_WEBHOOK_SECRET
LEMON_SQUEEZY_STORE_ID
RESEND_API_KEY
BLOB_READ_WRITE_TOKEN
NEXT_PUBLIC_APP_URL
POSTHOG_KEY
```

### Local development database (Docker)
```yaml
# docker-compose.yml
version: '3.8'
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: brand_system_builder
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

Local DATABASE_URL:
```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/brand_system_builder"
```

Production DATABASE_URL (Neon):
```
DATABASE_URL="postgresql://[neon-connection-string]"
```

Zero code changes required when switching between local and production. Only the environment variable changes.

### Performance requirements
- Landing page: Lighthouse score 90 or above
- First Contentful Paint: under 1.5 seconds
- AI interview response time: under 3 seconds per AI response
- Document generation: under 90 seconds total
- ZIP file generation: under 10 seconds after document approval
- API route timeout: 120 seconds maximum

### Security requirements
- All API keys stored as environment variables, never exposed to client
- Lemon Squeezy webhook signature verification on all webhook events
- User can only access their own documents (row-level security via BetterAuth user ID)
- Input sanitisation on all user-submitted text before sending to AI
- Rate limiting on AI interview endpoint: max 30 requests per user per hour
- Free tier: rate limiting and generation caps enforced per email address, not per user ID, since there is no account
- HTTPS enforced on all routes

---

## 10. DATA MODELS

### FreeLead (free tier, no account)
```typescript
model FreeLead {
  id              String    @id @default(cuid())
  email           String    @unique
  onboardingData  Json?
  interviewData   Json?
  generatedDocs   Json?
  approvedDocs    Json?
  downloadUrl     String?
  downloadExpiry  DateTime?
  status          String    @default("started")
  followUpSentAt  DateTime?
  convertedToUserId String?
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
}
```

### User (paid tier, full account)
```typescript
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String
  passwordHash  String
  emailVerified Boolean   @default(false)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  sessions      Session[]
  purchases     Purchase[]
  authSessions  AuthSession[]
}

model AuthSession {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  token     String   @unique
  expiresAt DateTime
  createdAt DateTime @default(now())
}
```

### Purchase
```typescript
model Purchase {
  id                    String    @id @default(cuid())
  userId                String
  user                  User      @relation(fields: [userId], references: [id])
  lemonSqueezyOrderId   String    @unique
  type                  String    @default("full") // "full" or "refresh"
  amount                Int
  status                String
  createdAt             DateTime  @default(now())
  session               Session?
}
```

### Session
```typescript
model Session {
  id              String    @id @default(cuid())
  userId          String
  user            User      @relation(fields: [userId], references: [id])
  purchaseId      String    @unique
  purchase        Purchase  @relation(fields: [purchaseId], references: [id])
  status          String    @default("onboarding")
  onboardingData  Json?
  interviewData   Json?
  voiceSamples    String?
  generatedDocs   Json?
  approvedDocs    Json?
  downloadUrl     String?
  downloadExpiry  DateTime?
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
}
```

### Session status enum
```
onboarding
payment_pending
payment_complete
interview_in_progress
interview_complete
generating
review
download_ready
complete
```

---

## 11. API ENDPOINTS

### Authentication
All protected routes (paid tier) require a valid BetterAuth session token. Free tier routes are keyed by email address instead, since there is no account.

### Free tier onboarding
```
POST /api/free/start
Body: { email }
Response: { leadId, nextStep: "onboarding" }

POST /api/free/onboarding
Body: { leadId, role, audience }
Response: { leadId, nextStep: "interview" }
```

### Onboarding
```
POST /api/onboarding
Body: { name, role, audience, buildingFor, challenge }
Response: { sessionId, nextStep: "payment" }
```

### Payment
```
POST /api/payment/create-checkout
Body: { sessionId, type: "full" | "refresh" }
Response: { checkoutUrl }

POST /api/payment/webhook
Body: Lemon Squeezy webhook event
Response: { received: true }
```

### Interview
```
GET /api/interview/:sessionId
Response: { currentInput, messages, progress }

POST /api/interview/:sessionId/message
Body: { message, inputIndex }
Response: { aiResponse, isComplete, nextInput }

POST /api/interview/:sessionId/voice-samples
Body: { samples: string[] }
Response: { voicePatterns, prefilledSections }

POST /api/interview/:sessionId/complete
Response: { status: "generating" }
```

### Generation
```
GET /api/generation/:sessionId/status
Response: { status, completedDocs, totalDocs }

POST /api/generation/:sessionId/start
Response: { status: "started" }
```

### Review
```
GET /api/review/:sessionId
Response: { documents: { [key]: string }[] }

POST /api/review/:sessionId/regenerate
Body: { documentKey, sectionKey, instruction }
Response: { regeneratedSection }

POST /api/review/:sessionId/approve
Body: { documentKey }
Response: { status: "approved" }

POST /api/review/:sessionId/complete
Response: { downloadUrl }
```

### Download
```
GET /api/download/:sessionId
Response: ZIP file stream

POST /api/download/:sessionId/email
Response: { sent: true }
```

---

## 12. UI AND UX REQUIREMENTS

### Design principles
- Clean, minimal, and professional
- Brand colours: Primary Purple #392467, Dark Navy #0F172A, White #FFFFFF
- Font: Montserrat (Google Fonts)
- No dark patterns anywhere in the flow
- Every screen must have a clear primary action and an easy way to go back

### Landing page sections (in order)
1. Navigation: logo, pricing, login, Get Started CTA
2. Hero: headline, sub-headline, primary CTA, product preview (animated mock at launch; replace with real product screenshots after interview/review UI ships)
3. Problem: 3 pain points described simply
4. How it works: 4 step visual breakdown
5. What you get: list of 8 documents with brief descriptions
6. Who it is for: 3 user types with brief descriptions
7. Social proof: founder story at launch; testimonials and logos when available (content slots in `src/content/landing.ts`)
8. Pricing: free vs $49 side by side, what is included, CTAs, refund trust note
9. FAQ: 6 to 8 common questions
10. Closing CTA: dual free/paid CTAs
11. Footer: privacy, terms, refund, contact, social links (when profiles are live)

**Post-UI asset workflow:** After core product surfaces exist (interview, review, download), capture real screenshots of the live UI and swap them into the hero preview (and any secondary marketing visuals). Do not invent customer logos or quotes; fill testimonial slots only with permission.

### Interview interface
- Full screen, distraction-free
- Left sidebar showing 7 inputs with progress indicators (not started, in progress, complete)
- Main area shows conversation thread
- User input at the bottom with send button
- AI responses appear with a subtle typing indicator before content streams in
- Section completion marked with a checkmark in sidebar

### Review interface
- Tabs across the top for each of the 8 documents
- Document content rendered in clean typography
- Each section has three action buttons: Edit, Regenerate, Approve
- Regenerate opens a modal where user types specific instruction
- Progress bar showing how many documents have been approved
- Download button activates when all documents are approved or accepted

### Mobile responsiveness
- Landing page: fully responsive
- Interview interface: functional on mobile but optimised for desktop
- Review interface: desktop preferred, mobile accessible
- Download: works on all devices

---

## 13. NON-FUNCTIONAL REQUIREMENTS

### Availability
- Target uptime: 99.5% or above
- Vercel handles infrastructure, automatic failover

### Scalability
- Version 1 designed for up to 100 concurrent users
- Anthropic API rate limits must be monitored and handled gracefully
- Database connection pooling via Prisma

### Data retention
- User data retained for 12 months after last activity
- Generated documents stored for 30 days then deleted from storage
- Download links expire after 30 days
- Users can re-request documents within their account for up to 12 months

### Compliance
- GDPR compliant: clear privacy policy, data deletion on request
- No selling of user data
- Lemon Squeezy handles all payment data, no card details stored in application database
- Cookie consent banner on landing page

### Error handling
- All API routes must return meaningful error messages
- User-facing errors must be written in plain language not technical jargon
- Failed AI generation must offer clear retry option
- Payment failures handled gracefully with specific guidance

---

## 14. OUT OF SCOPE (VERSION 2+)

The following features are explicitly excluded from Version 1 and deferred to future versions:

**Version 2:**
- Multiple brand profiles per user
- Referral program

**Version 3:**
- Content Repurposing Tool integrated into the platform
- Carousel Generator integrated into the platform
- Subscription billing model

**Version 4:**
- Team and collaboration features
- White label version for agencies
- API access for developers
- Integrations with Notion, Canva, Buffer

**Mobile app:** Not on the roadmap until web product reaches product-market fit.

---

## 15. APPENDIX

### Document templates
The 8 document templates that define the structure of each generated file are located in the brand system documents built during the founder's own brand system session. These serve as the structural and content reference for AI generation.

Reference files:
- brand-foundation.md
- brand-voice-tone.md
- brand-assets.md
- platform-strategy.md
- content-pillars.md
- content-production-capacity.md
- workflow-and-tools.md
- feedback-and-improvement.md

### User flow diagram
Reference file: brand-system-builder-user-flow.svg

### Pricing rationale
$49 one-time purchase for the full paid tier, free tier as the entry point, was chosen because:
- The free tier filters for genuine interest while removing the risk of paying before seeing real output
- $49 filters for serious users who are committed to using the output
- It is accessible to the primary audience (developers, creators, solopreneurs)
- It is significantly below the cost of a brand consultant ($500 to $5,000)
- The free tier builds a qualified email list of people who have already experienced real, specific output
- It validates willingness to pay before building subscription infrastructure
- The $19 refresh fee is priced well below the original purchase so updating an existing system never feels like paying twice for the same thing

### Build timeline estimate
Building evenings and weekends with AI-assisted development using Claude Code:

| Week | Focus |
|---|---|
| 1 to 2 | Landing page, auth, onboarding, Lemon Squeezy payment, free tier email capture flow |
| 3 to 4 | Interview interface and AI conversation engine |
| 5 to 6 | Voice detection and document generation |
| 7 to 8 | Review interface, section-level regeneration, download |
| 9 to 10 | Post-download upsell, email delivery, analytics |
| 11 to 12 | Beta testing, bug fixes, polish, launch |

### Related products (to be built after Version 1 launch)
1. Content Repurposing Tool
2. AI-Powered Carousel Generator
3. Brand System Builder Version 2 with dashboard

---

*Brand System Builder PRD v1.0 — Oladipupo Ishola — April 2026*
