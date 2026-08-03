import Link from "next/link";
import { HeroPreview } from "@/components/landing/hero-preview";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { LANDING_HERO } from "@/content/landing";

/**
 * Marketing hero: signature, dual CTAs, animated product preview.
 */
export function HeroSection() {
  const { productName, signature, support, freeCta, paidCta } = LANDING_HERO;

  return (
    <section aria-label="Hero" className="border-b border-border bg-white">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:gap-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:items-center lg:py-24">
        <ScrollReveal>
          <p className="text-sm font-medium tracking-wide text-primary">
            {productName}
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl md:text-5xl">
            {signature}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:mt-5 sm:text-lg">
            {support}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href={freeCta.href}
              className="cta-lift inline-flex h-12 min-h-11 w-full items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-white shadow-sm hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-11 sm:w-auto"
            >
              {freeCta.label}
            </Link>
            <Link
              href={paidCta.href}
              className="cta-lift inline-flex h-12 min-h-11 w-full items-center justify-center rounded-md border border-border bg-white px-5 text-sm font-medium text-navy hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:h-11 sm:w-auto"
            >
              {paidCta.label}
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={120}>
          <HeroPreview />
        </ScrollReveal>
      </div>
    </section>
  );
}
