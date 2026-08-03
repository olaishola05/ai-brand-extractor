import type { Metadata } from "next";
import { ClosingCtaSection } from "@/components/landing/closing-cta-section";
import { FaqSection } from "@/components/landing/faq-section";
import { HeroSection } from "@/components/landing/hero-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { ProblemSection } from "@/components/landing/problem-section";
import { SocialProofSection } from "@/components/landing/social-proof-section";
import { WhatYouGetSection } from "@/components/landing/what-you-get-section";
import { WhoForSection } from "@/components/landing/who-for-section";
import { LANDING_SEO } from "@/content/landing";

export const metadata: Metadata = {
  title: {
    absolute: LANDING_SEO.title,
  },
  description: LANDING_SEO.description,
  openGraph: {
    title: LANDING_SEO.openGraph.title,
    description: LANDING_SEO.openGraph.description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: LANDING_SEO.openGraph.title,
    description: LANDING_SEO.openGraph.description,
  },
};

/**
 * Full marketing landing (PRD section order + social proof + closing CTA).
 */
export default function Home() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <WhatYouGetSection />
      <WhoForSection />
      <SocialProofSection />
      <PricingSection />
      <FaqSection />
      <ClosingCtaSection />
    </>
  );
}
