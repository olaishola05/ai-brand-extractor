/**
 * Draft legal copy for V1 marketing shells.
 * Clearly marked draft until counsel review. Aligns with PRD: digital goods,
 * no card storage, data retention high-level, privacy/terms/refund.
 */

export type LegalDoc = {
  slug: "privacy" | "terms" | "refund";
  title: string;
  lastUpdated: string;
  status: "draft";
  sections: { heading: string; body: string[] }[];
};

export const LEGAL_DOCS: Record<LegalDoc["slug"], LegalDoc> = {
  privacy: {
    slug: "privacy",
    title: "Privacy policy",
    lastUpdated: "July 2026",
    status: "draft",
    sections: [
      {
        heading: "Status",
        body: [
          "This is a draft policy for Brand System Builder Version 1. It will be reviewed before public paid launch. It is not legal advice.",
        ],
      },
      {
        heading: "What we collect",
        body: [
          "Free tier: email address, onboarding answers, interview content, generated documents, and technical logs needed to run the service.",
          "Paid tier: account details (such as name and email), onboarding and interview data, purchase records (provider, amount, currency, status), and download metadata.",
          "We do not store card numbers. Payment providers process payments on our behalf.",
        ],
      },
      {
        heading: "How we use data",
        body: [
          "To run interviews, generate brand documents, deliver downloads, send transactional email, prevent abuse, and improve the product.",
          "We do not sell personal data.",
        ],
      },
      {
        heading: "Analytics and cookies",
        body: [
          "Marketing analytics (for example PostHog) load only after you accept non-essential cookies where a consent banner is shown.",
          "Essential cookies or storage may be required for security, sessions, and consent preferences.",
        ],
      },
      {
        heading: "Retention",
        body: [
          "Generated files may be stored for a limited period (target: about 30 days in object storage) with download links that expire.",
          "Account and purchase records may be retained longer for support, fraud prevention, and legal requirements (product target: up to 12 months after last activity for account data, subject to final policy).",
        ],
      },
      {
        heading: "Your requests",
        body: [
          "You may request access or deletion of personal data by contacting us. Version 1 may fulfill deletion manually within a reasonable time.",
        ],
      },
      {
        heading: "Contact",
        body: [
          "Questions: hello@brandsystembuilder.com",
        ],
      },
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms of service",
    lastUpdated: "July 2026",
    status: "draft",
    sections: [
      {
        heading: "Status",
        body: [
          "These are draft terms for Brand System Builder Version 1 and will be finalized before public paid launch.",
        ],
      },
      {
        heading: "The service",
        body: [
          "Brand System Builder provides an AI-guided interview and generated brand documents for personal or business use of the account holder.",
          "Free and paid features differ as described on the site at the time of use.",
        ],
      },
      {
        heading: "Accounts and free access",
        body: [
          "Paid features require an account. Free access uses email and secure tokens without creating a full account.",
          "You are responsible for the accuracy of information you provide and for keeping access credentials confidential.",
        ],
      },
      {
        heading: "Acceptable use",
        body: [
          "Do not misuse the service, attempt to extract other users' data, overload the system, or use outputs for unlawful purposes.",
          "AI outputs can be wrong. You must review documents before relying on them.",
        ],
      },
      {
        heading: "Intellectual property",
        body: [
          "You retain rights in the content you submit. Subject to these terms, you may use generated documents for your brand and business.",
          "The product software, design, and templates remain our property.",
        ],
      },
      {
        heading: "Limitation of liability",
        body: [
          "The service is provided as available. To the fullest extent permitted by law, we are not liable for indirect or consequential damages arising from use of AI-generated content or service interruptions.",
        ],
      },
      {
        heading: "Contact",
        body: ["hello@brandsystembuilder.com"],
      },
    ],
  },
  refund: {
    slug: "refund",
    title: "Refund policy",
    lastUpdated: "July 2026",
    status: "draft",
    sections: [
      {
        heading: "Status",
        body: [
          "This is a draft refund policy for digital one-time purchases in Version 1. Final wording may change before launch.",
        ],
      },
      {
        heading: "Digital goods",
        body: [
          "The full brand system and refresh purchases are digital products delivered electronically after payment and completion of the product flow.",
        ],
      },
      {
        heading: "When refunds may apply",
        body: [
          "If checkout succeeded but you cannot access the product due to a verified technical failure on our side, contact support for a fix or refund.",
          "If you simply change your mind after download, refunds may be limited because the product is digital and immediately usable. We will still review goodwill requests case by case in early access.",
        ],
      },
      {
        heading: "How to request",
        body: [
          "Email hello@brandsystembuilder.com with the email used at purchase, approximate date, and a short description of the issue.",
          "Refunded purchases may lose re-download and refresh eligibility until the matter is resolved.",
        ],
      },
      {
        heading: "Payment providers",
        body: [
          "Charges appear via our payment providers (for example Lemon Squeezy or Paystack depending on routing). Chargebacks should be a last resort after contacting us.",
        ],
      },
    ],
  },
};

export function getLegalDoc(slug: LegalDoc["slug"]): LegalDoc {
  return LEGAL_DOCS[slug];
}
