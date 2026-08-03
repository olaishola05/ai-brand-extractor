import Link from "next/link";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { PRICING } from "@/content/landing";

/**
 * Side-by-side free vs $49 one-time pricing (USD list price).
 */
export function PricingSection() {
  const { sectionTitle, free, paid, refundNote } = PRICING;

  return (
    <section
      aria-label="Pricing"
      className="border-b border-border bg-surface"
      id="pricing"
    >
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <ScrollReveal>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
            {sectionTitle}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted">{paid.currencyNote}</p>
        </ScrollReveal>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-2">
          <ScrollReveal delayMs={40}>
            <PricingCard
              name={free.name}
              priceLabel={free.priceLabel}
              cadence={free.cadence}
              highlights={free.highlights}
              ctaLabel={free.cta.label}
              ctaHref={free.cta.href}
            />
          </ScrollReveal>
          <ScrollReveal delayMs={110}>
            <PricingCard
              name={paid.name}
              priceLabel={paid.priceLabel}
              cadence={paid.cadence}
              highlights={paid.highlights}
              ctaLabel={paid.cta.label}
              ctaHref={paid.cta.href}
              emphasized
            />
          </ScrollReveal>
        </div>

        <ScrollReveal delayMs={140}>
          <p className="mt-6 text-center text-sm text-muted sm:mt-8">
            {refundNote.prefix}{" "}
            <Link
              href={refundNote.href}
              className="font-medium text-navy underline-offset-4 hover:underline"
            >
              {refundNote.label}
            </Link>{" "}
            {refundNote.suffix}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}

function PricingCard({
  name,
  priceLabel,
  cadence,
  highlights,
  ctaLabel,
  ctaHref,
  emphasized = false,
}: {
  name: string;
  priceLabel: string;
  cadence: string;
  highlights: readonly string[];
  ctaLabel: string;
  ctaHref: string;
  emphasized?: boolean;
}) {
  return (
    <div
      className={
        emphasized
          ? "flex h-full flex-col rounded-xl border border-primary bg-white p-5 shadow-sm ring-1 ring-primary/20 transition-shadow duration-300 hover:shadow-md sm:p-6"
          : "flex h-full flex-col rounded-xl border border-border bg-white p-5 transition-shadow duration-300 hover:shadow-sm sm:p-6"
      }
    >
      <p className="text-sm font-semibold text-navy">{name}</p>
      <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
        {priceLabel}
      </p>
      <p className="mt-1 text-sm text-muted">{cadence}</p>
      <ul className="mt-6 flex-1 space-y-3">
        {highlights.map((item) => (
          <li key={item} className="flex gap-2 text-sm text-muted">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <Link
        href={ctaHref}
        className={
          emphasized
            ? "cta-lift mt-8 inline-flex h-12 min-h-11 w-full items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-white shadow-sm hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-11"
            : "cta-lift mt-8 inline-flex h-12 min-h-11 w-full items-center justify-center rounded-md border border-border bg-white px-5 text-sm font-medium text-navy hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:h-11"
        }
      >
        {ctaLabel}
      </Link>
    </div>
  );
}
