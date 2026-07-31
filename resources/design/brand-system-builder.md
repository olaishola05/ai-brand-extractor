# Brand System Builder — Design System

**Status:** Locked (v1)  
**Last updated:** July 2026  
**Product:** Brand System Builder  
**Source decisions:** PRD v2 + design dialogue (July 2026)

This file is the single source of truth for frontend visual design. All UI work must follow it. Do not invent alternate palettes, fonts, or aesthetics without an explicit decision recorded in `CONTEXT.md`.

---

## 1. Product character

### Positioning
A calm AI brand-strategist studio that turns a focused session into a finished, AI-ready brand system.

### Signature statement
**From blank slate to brand system — in one session.**

Not a logo toy. Not a course. A guided strategy conversation that ends with documents you can actually use.

### Hero copy (marketing)
- **Primary:** Build your brand system in one focused session.
- **Support:** Answer with depth. Review what the AI wrote. Download docs ready for Claude, Cursor, and your whole content stack.

### Aesthetic direction
**Editorial product craft**

| Borrow | Use for |
| --- | --- |
| Vercel-like calm | Landing, pricing, trust, airy hierarchy |
| Linear-like focus | Interview and review workbench density |
| Own brand tokens | Purple identity, signature experience |

Not: logo-maker carnival, purple mesh-gradient AI SaaS, pure monochrome devtool.

### What “unforgettable” means
Spend boldness on these only:

1. **Landing product preview** — messy answers transform into clean brand docs (3 free / 8 paid)
2. **Interview progress** — brand inputs complete like a strategy ritual, not a form
3. **Review typography** — generated docs feel premium and personal to read
4. **Clear free vs paid** — no dark patterns

Everything else stays quiet.

---

## 2. Signature experience (hybrid)

One memory, three beats:

| Beat | Surface | Job |
| --- | --- | --- |
| **1. Promise visual** | Landing | Show the prize: brand system docs as the outcome |
| **2. Session** | Interview | Guided conversation with clear input progress |
| **3. Reveal + review** | Generation → Review | Docs appear; edit / regenerate / approve; download |

User should leave thinking: *I saw the outcome → I did the session → I owned the documents.*

---

## 3. Two modes, one system

Same tokens, fonts, components, and voice. Different density and energy.

### Marketing mode
**Surfaces:** landing, pricing, onboarding intro, post-download upsell, FAQ, legal.

- More whitespace and section storytelling
- Strong hierarchy and product mockup as hero
- Purple used for identity and primary CTAs
- Goal: trust and conversion

### Workbench mode
**Surfaces:** AI interview, generation progress, document review, account download dashboard.

- Full-screen, low distraction
- Sidebar or rail for progress; main content for chat or docs
- Almost no decoration
- Goal: focus and completion (60–90 minute session)

---

## 4. Color tokens

| Token | Hex | Role |
| --- | --- | --- |
| `primary` | `#392467` | Brand purple — logo, primary CTAs, active step, key links |
| `navy` | `#0F172A` | Structure — headlines, dark sections, strong text |
| `white` | `#FFFFFF` | Primary backgrounds and reading surfaces |
| `surface` | `#F7F7F9` | Cards, chrome, subtle panels |
| `muted` | `#64748B` | Secondary labels, helper text |
| `border` | `#E2E8F0` | Dividers, input borders |
| `success` | `#16A34A` | Section approved / complete |
| `danger` | `#DC2626` | Errors only |

### Usage rules
- Purple is **action + identity**, roughly 10–15% of any given screen maximum.
- No purple mesh gradients as product identity.
- Landing may use one strong purple moment (CTA band, accent stroke on product preview).
- Interview and review stay mostly white / surface / navy with purple accents.
- Dark navy sections are allowed on marketing for contrast blocks; workbench defaults to light for long reading and chat.

### Free vs paid visual honesty
- Same system for both tiers.
- Free: lighter progress (2 inputs), 3-doc review — still beautiful.
- Paid: fuller progress rail, voice-detection step, 8-doc review — deeper, not louder.

---

## 5. Typography

Montserrat is **not** used.

| Role | Font | Weight notes |
| --- | --- | --- |
| Display / landing headlines | **Fraunces** (preferred) or **Newsreader** | Medium–semibold; restrained use on marketing only |
| UI, body, interview, review | **Plus Jakarta Sans** | Regular body; medium/semibold labels and buttons |
| Mono (optional) | System mono or Geist Mono | Code samples, doc filenames only if needed |

### Scale (recommended starting point)
| Step | Size | Use |
| --- | --- | --- |
| `display` | 48–64px | Landing hero only |
| `h1` | 32–40px | Page titles |
| `h2` | 24–28px | Section titles |
| `h3` | 18–20px | Card / doc section titles |
| `body` | 16px | Default reading and chat |
| `small` | 14px | Meta, helper, progress labels |
| `caption` | 12px | Badges, fine print |

### Type rules
- Sentence case for UI labels and buttons (e.g. “Try it free”, “Get the full system”).
- Generated brand documents: prioritize readable long-form; generous line-height (1.6+).
- Do not pair three display fonts. Display + UI sans only.

---

## 6. Layout and components

### Landing (marketing)
Order from PRD, styled with this system:
1. Nav — logo, pricing, login, primary CTA
2. Hero — signature statement, dual CTAs (free / $49), product preview
3. Problem — three pain points, simple language
4. How it works — four steps
5. What you get — free 3 docs vs paid 8 docs
6. Who it is for — three user types
7. Pricing — free and paid side by side
8. FAQ
9. Footer — privacy, terms, contact

### Interview (workbench)
- Full-screen, distraction-free
- Left rail: brand inputs with status (not started / in progress / complete)
- Main: conversation thread; subtle typing indicator before streamed AI replies
- Bottom: input + send
- Purple for active input; success green for complete

### Review (workbench)
- Top tabs for documents (3 free / 8 paid)
- Clean long-form document rendering
- Per section: Edit · Regenerate · Approve
- Progress of approvals; download unlocks when all accepted

### Motion
- Prefer subtle CSS: fade/slide for section transitions, soft streaming cursor
- One orchestrated landing moment (preview transform) is enough
- Respect `prefers-reduced-motion`
- No constant ambient particle noise

### Accessibility
- Visible keyboard focus rings (navy or purple outline on light surfaces)
- WCAG AA contrast for text on white and on navy
- Do not rely on color alone for complete vs incomplete states (icons + labels)

---

## 7. Voice in the UI

Match the AI strategist tone from the PRD:

- Conversational, warm, direct
- Encouraging without sycophancy
- No dark patterns; skip always available on upsells
- Errors in plain language with a clear next action

Button examples:
- Try it free
- Get the full system — $49
- Continue interview
- Regenerate section
- Approve and continue
- Download brand system

---

## 8. Implementation notes (when building)

- Stack intent: Next.js, TypeScript, Tailwind CSS, Shadcn UI
- Map tokens to CSS variables (e.g. `--color-primary`, `--color-navy`) and Tailwind theme extension
- Load Fraunces + Plus Jakarta Sans via `next/font` (or equivalent)
- Shadcn components should be restyled to these tokens; do not keep default zinc/violet themes
- Prefer composition of Shadcn primitives over one-off styled divs for forms, dialogs, tabs

### CSS variable sketch
```css
:root {
  --color-primary: #392467;
  --color-navy: #0F172A;
  --color-white: #FFFFFF;
  --color-surface: #F7F7F9;
  --color-muted: #64748B;
  --color-border: #E2E8F0;
  --color-success: #16A34A;
  --color-danger: #DC2626;
  --font-display: "Fraunces", ui-serif, Georgia, serif;
  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;
}
```

---

## 9. Explicit non-goals

- No Inter / Roboto / Montserrat as brand type
- No purple-on-white mesh gradient heroes as the identity
- No maximalist portfolio effects on the interview screen
- No separate visual brand for free vs paid (depth differs, system does not)

---

## 10. Related files

| File | Role |
| --- | --- |
| `brand-system-builder-prd-v2.md` | Product requirements |
| `CONTEXT.md` | Project status and decisions |
| `task.md` | Active task tracker |
| `AGENTS.md` | Agent rules (points here for design) |
