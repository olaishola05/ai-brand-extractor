import Link from "next/link";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { LANDING_CLOSING_CTA } from "@/content/landing";

/**
 * Final conversion band after FAQ: dual CTAs, full-width friendly on mobile.
 */
export function ClosingCtaSection() {
  const { title, support, freeCta, paidCta } = LANDING_CLOSING_CTA;

  return (
    <section
      aria-label="Get started"
      className="border-b border-border bg-navy"
      id="get-started"
    >
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
              {support}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
              <Link
                href={freeCta.href}
                className="cta-lift inline-flex h-12 min-h-11 w-full items-center justify-center rounded-md bg-white px-5 text-sm font-medium text-navy shadow-sm hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-11 sm:w-auto"
              >
                {freeCta.label}
              </Link>
              <Link
                href={paidCta.href}
                className="cta-lift inline-flex h-12 min-h-11 w-full items-center justify-center rounded-md border border-white/30 bg-primary px-5 text-sm font-medium text-white shadow-sm hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-11 sm:w-auto"
              >
                {paidCta.label}
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
