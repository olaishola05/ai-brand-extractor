import { SITE_NAME, SITE_SIGNATURE } from "@/lib/site";

/**
 * Marketing landing copy and constants (app product, not user brand systems).
 * Voice: resources/copy/voice.md — sentence case CTAs, no dark patterns.
 */

export const ROUTES = {
  home: "/",
  freeStart: "/free/start",
  signup: "/signup",
  login: "/login",
  pricingHash: "/#pricing",
  privacy: "/privacy",
  terms: "/terms",
  refund: "/refund",
  contactMailto: "mailto:hello@brandsystembuilder.com",
} as const;

/** Replace when a real support inbox is live. */
export const CONTACT_EMAIL = "hello@brandsystembuilder.com";

export const FREE_CTA = {
  label: "Try it free",
  href: ROUTES.freeStart,
} as const;

export const PAID_CTA = {
  label: "Get the full system, $49",
  href: ROUTES.signup,
} as const;

export const LANDING_HERO = {
  productName: SITE_NAME,
  signature: SITE_SIGNATURE,
  support:
    "Answer with depth. Review what the AI wrote. Download docs ready for Claude, Cursor, and your whole content stack.",
  freeCta: FREE_CTA,
  paidCta: PAID_CTA,
} as const;

export const LANDING_PROBLEM = {
  title: "Most brand work starts as a blank page",
  points: [
    {
      title: "Scattered answers",
      body: "Your positioning lives in half-finished Notion docs, voice notes, and threads you cannot hand to a teammate or an AI.",
    },
    {
      title: "Generic AI output",
      body: "Without a real system, every tool invents a new brand voice. Content sounds polished and still wrong.",
    },
    {
      title: "No finish line",
      body: "Courses and templates leave you researching forever. You need a guided session that ends with files you can use.",
    },
  ],
} as const;

export const LANDING_HOW_IT_WORKS = {
  title: "How it works",
  steps: [
    {
      title: "Share context",
      body: "A short onboarding, then a focused interview about who you serve and how you show up.",
    },
    {
      title: "Talk it through",
      body: "An AI strategist asks better questions so your answers get specific, not generic.",
    },
    {
      title: "Review the system",
      body: "Edit, regenerate, and approve each section until it sounds like you.",
    },
    {
      title: "Download and use",
      body: "Get markdown ready for Claude, Cursor, Copilot, and your content workflow.",
    },
  ],
} as const;

/** Free tier document set (3). */
export const FREE_DOCUMENTS = [
  {
    id: "brand-foundation",
    title: "Brand foundation",
    description: "Who you are, who you serve, and the promise you make.",
  },
  {
    id: "brand-voice-tone",
    title: "Brand voice and tone",
    description: "How you sound in writing: stance, patterns, and do-nots.",
  },
  {
    id: "brand-system-summary",
    title: "Brand system summary",
    description: "A tight PDF-ready overview of the free system.",
  },
] as const;

/** Paid tier document set (8 long-form + summary included in product copy as full system). */
export const PAID_DOCUMENTS = [
  {
    id: "brand-foundation",
    title: "Brand foundation",
    description: "Positioning, audience, and promise with full depth.",
  },
  {
    id: "brand-voice-tone",
    title: "Brand voice and tone",
    description: "Voice system grounded in your samples and interview.",
  },
  {
    id: "brand-assets",
    title: "Brand assets",
    description: "Messaging blocks and reusable language for the stack.",
  },
  {
    id: "platform-strategy",
    title: "Platform strategy",
    description: "Where you show up and what each channel is for.",
  },
  {
    id: "content-pillars",
    title: "Content pillars",
    description: "Themes that keep content coherent for months.",
  },
  {
    id: "content-production-capacity",
    title: "Content production capacity",
    description: "A realistic cadence based on how you actually work.",
  },
  {
    id: "workflow-and-tools",
    title: "Workflow and tools",
    description: "How the system plugs into your AI and publishing tools.",
  },
  {
    id: "feedback-and-improvement",
    title: "Feedback and improvement",
    description: "How you refine the system as the brand evolves.",
  },
] as const;

export const LANDING_WHAT_YOU_GET = {
  title: "What you get",
  free: {
    title: "Free",
    summary: "3 documents to prove the session works",
    documents: FREE_DOCUMENTS,
  },
  paid: {
    title: "Full system",
    summary: "8 documents plus a PDF-ready summary",
    documents: PAID_DOCUMENTS,
  },
} as const;

export const LANDING_WHO_FOR = {
  title: "Who it is for",
  audiences: [
    {
      title: "Founders and operators",
      body: "You need a clear brand system before you scale content or hire help.",
    },
    {
      title: "Creators and consultants",
      body: "Your personal brand drives the business, but the system is still in your head.",
    },
    {
      title: "Small teams",
      body: "You want AI-ready docs everyone can share instead of another brand workshop.",
    },
  ],
} as const;

export const PRICING = {
  sectionTitle: "Pricing",
  free: {
    id: "free",
    name: "Free",
    priceLabel: "Free",
    listPriceUsd: 0,
    cadence: "One focused session",
    highlights: [
      "Email only. No account required.",
      "Shorter interview path",
      "3 brand documents + summary",
      "Review, edit, and download in-session",
    ],
    cta: FREE_CTA,
  },
  paid: {
    id: "full",
    name: "Full system",
    priceLabel: "$49",
    listPriceUsd: 49,
    cadence: "One-time",
    currencyNote: "Priced in USD worldwide. Local payment methods may apply in some regions.",
    highlights: [
      "Account + secure checkout",
      "Full interview with voice detection",
      "All 8 brand documents + PDF summary",
      "Re-download from your dashboard",
    ],
    cta: PAID_CTA,
  },
  /** Trust line under cards; links to /refund. */
  refundNote: {
    label: "See refund policy",
    href: ROUTES.refund,
    prefix: "Digital goods. Review our",
    suffix: "before you buy.",
  },
} as const;

export const LANDING_FAQ = [
  {
    question: "How long does a session take?",
    answer:
      "Most people finish in under 90 minutes. Free is shorter. Paid goes deeper, including voice samples.",
  },
  {
    question: "What do I download?",
    answer:
      "Markdown brand documents you can drop into Claude, Cursor, Copilot, or your content tools. Paid also includes a PDF-ready summary.",
  },
  {
    question: "Is the free tier really free?",
    answer:
      "Yes. Enter an email, complete the free path, and download. No card and no account.",
  },
  {
    question: "What is included in the $49 full system?",
    answer:
      "A full guided interview, voice detection, eight long-form docs, summary, and account access to re-download.",
  },
  {
    question: "Do you store my card details?",
    answer:
      "No. Payments go through our payment providers. We store purchase records, not card numbers.",
  },
  {
    question: "Can I pay from Nigeria?",
    answer:
      "Yes. Checkout routes by country. Nigerian customers may pay via local methods in Naira while the list price stays $49 USD.",
  },
  {
    question: "What if the AI gets something wrong?",
    answer:
      "You review every section. Edit inline or regenerate with instructions before you approve and download.",
  },
] as const;

/**
 * Social proof (PRD FR-01): founder story at launch; testimonials/logos when real.
 * Fill testimonials / logos when you have permission to publish them.
 * Hero preview stays animated until real product screenshots exist (post UI phases).
 */
export const LANDING_SOCIAL_PROOF = {
  title: "Built by someone who needed the same system",
  founder: {
    eyebrow: "Founder story",
    name: "Olaish",
    role: "Founder, Brand System Builder",
    body: "I kept restarting brand work in half-finished docs and generic AI prompts. Brand System Builder is the guided session I wanted: clear questions, real review, and files you can hand to Claude, Cursor, or a teammate the same day.",
  },
  /** Only publish: true items render as quotes. Keep unpublished as slots for later. */
  testimonials: [
    {
      id: "slot-1",
      quote:
        "Customer quotes appear here once early sessions are complete and we have permission to share them.",
      name: "Early user",
      role: "Placeholder",
      published: false,
    },
    {
      id: "slot-2",
      quote:
        "A second testimonial slot. Replace with a real name, role, and quote when available.",
      name: "Early user",
      role: "Placeholder",
      published: false,
    },
  ],
  /** Logo strip: add { name, href? } when partners/customers approve marks. */
  logos: [] as readonly { id: string; name: string; href?: string }[],
  logosEmptyLabel: "Partner and customer logos will appear here when available.",
} as const;

export const LANDING_CLOSING_CTA = {
  title: "Ready when you are",
  support:
    "Start free in a few minutes, or get the full eight-document system for $49 one-time.",
  freeCta: FREE_CTA,
  paidCta: PAID_CTA,
} as const;

/** Footer social: set href when the profile is live. Empty href = not rendered. */
export const SOCIAL_LINKS = [
  {
    id: "x",
    label: "X",
    href: "",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "",
  },
] as const;

/** Root / landing SEO and share cards. */
export const LANDING_SEO = {
  title: `${SITE_NAME} | Brand system in one session`,
  description:
    "From blank slate to a downloadable brand system in one guided session. Try three free docs, or get the full eight-document system for $49.",
  openGraph: {
    title: `${SITE_NAME} | Brand system in one session`,
    description:
      "Guided AI brand interview. Review, edit, and download markdown docs ready for Claude, Cursor, and your content stack.",
  },
} as const;

export const LANDING_NAV = {
  pricing: { label: "Pricing", href: ROUTES.pricingHash },
  login: { label: "Log in", href: ROUTES.login },
  primaryCta: PAID_CTA,
} as const;
